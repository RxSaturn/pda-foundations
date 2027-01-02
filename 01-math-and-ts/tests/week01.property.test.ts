import { describe, it, expect } from "vitest";
import * as fc from "fast-check";
import * as V from "../src/vec2";
import * as G from "../src/geometry";
import * as M from "../src/mat2d";
import * as B from "../src/bezier";

const coord = fc.double({ min: -1e4, max: 1e4, noNaN: true, noDefaultInfinity: true });
const arbVec2 = fc.record({ x: coord, y: coord });
const nonZeroScale = fc.double({ min: 0.05, max: 50, noNaN: true }).chain((s) =>
  fc.boolean().map((neg) => (neg ? -s : s))
);

describe("Dia 1 - Álgebra de Vec2 & Segurança Numérica", () => {
  it("soma vetorial é comutativa, associativa e possui elemento neutro", async () => {
    await fc.assert(
      fc.property(arbVec2, arbVec2, arbVec2, (a, b, c) => {
        expect(V.vecApproxEqual(V.add(a, b), V.add(b, a))).toBe(true);
        expect(V.vecApproxEqual(V.add(V.add(a, b), c), V.add(a, V.add(b, c)), 1e-4)).toBe(true);
        expect(V.vecApproxEqual(V.add(a, { x: 0, y: 0 }), a)).toBe(true);
      })
    );
  });

  it("normalize gera vetor unitário (||v|| = 1) ou vetor zero seguro sem NaN", async () => {
    expect(V.normalize({ x: 0, y: 0 })).toEqual({ x: 0, y: 0 });
    await fc.assert(
      fc.property(arbVec2, (v) => {
        const n = V.normalize(v);
        expect(Number.isNaN(n.x) || Number.isNaN(n.y)).toBe(false);
        if (V.length(v) >= V.EPSILON) {
          expect(V.approxEqual(V.length(n), 1, 1e-5)).toBe(true);
        }
      })
    );
  });

  it("calcula Pitágoras (3-4-5), distância entre opostos e retorna false sem lançar erro", () => {
    expect(V.approxEqual(1, 2)).toBe(false);
    expect(V.vecApproxEqual({ x: 1, y: 5 }, { x: 99, y: 5 })).toBe(false);
    expect(V.lengthSq({ x: 3, y: 4 })).toBe(25);
    expect(V.length({ x: 3, y: 4 })).toBe(5);
    expect(V.distance({ x: -10, y: 0 }, { x: 10, y: 0 })).toBe(20);
  });
});

describe("Dia 2 - Dot, Cross 2D & Cone de Visão", () => {
  it("respeita a Desigualdade de Cauchy-Schwarz: |a · b| <= ||a|| * ||b||", async () => {
    await fc.assert(
      fc.property(arbVec2, arbVec2, (a, b) => {
        expect(Math.abs(V.dot(a, b))).toBeLessThanOrEqual(V.length(a) * V.length(b) + 1e-5);
      })
    );
  });

  it("resíduo da projeção ortogonal é perpendicular ao vetor base", async () => {
    await fc.assert(
      fc.property(arbVec2, arbVec2.filter((u) => V.length(u) > 1), (a, onto) => {
        const proj = V.project(a, onto);
        const perp = V.sub(a, proj);
        expect(V.approxEqual(V.dot(perp, onto), 0, 1e-3)).toBe(true);
      })
    );
  });

  it("detecta alvo dentro e fora de um cone de visão de 90 graus", () => {
    const pos = { x: 0, y: 0 };
    const fwd = { x: 1, y: 0 };
    const fov90 = Math.PI / 2;
    expect(V.isInsideVisionCone(pos, fwd, { x: 10, y: 8 }, fov90)).toBe(true);
    expect(V.isInsideVisionCone(pos, fwd, { x: 10, y: 12 }, fov90)).toBe(false);
    expect(V.isInsideVisionCone(pos, fwd, { x: -5, y: 0 }, fov90)).toBe(false);
    // Observador deslocado da origem em (100, 100) olhando para cima (0, 1):
    expect(V.isInsideVisionCone({ x: 100, y: 100 }, { x: 0, y: 1 }, { x: 102, y: 110 }, fov90)).toBe(true);
    expect(V.isInsideVisionCone({ x: 100, y: 100 }, { x: 0, y: 1 }, { x: 110, y: 100 }, fov90)).toBe(false);
    expect(V.isInsideVisionCone({ x: 10, y: 10 }, { x: 0, y: 0 }, { x: 10, y: 10 }, fov90)).toBe(false);
  });
});

describe("Dia 3 - Interpolação & Colisões Simétricas", () => {
  it("invLerp desfaz lerp no intervalo [0, 1]", async () => {
    await fc.assert(
      fc.property(
        coord,
        coord,
        fc.double({ min: 0, max: 1, noNaN: true }),
        (a, b, t) => {
          fc.pre(Math.abs(b - a) > 1e-2);
          const v = G.lerp(a, b, t);
          expect(V.approxEqual(G.invLerp(a, b, v), t, 1e-5)).toBe(true);
        }
      )
    );
  });

  it("colisão 2D é reflexiva e simétrica (intersects(A,B) === intersects(B,A))", async () => {
    const posRadius = fc.double({ min: 0.1, max: 500, noNaN: true });
    const arbCircle = fc.record({ kind: fc.constant("circle" as const), center: arbVec2, radius: posRadius });
    const arbAABB = fc.tuple(arbVec2, posRadius, posRadius).map(([min, w, h]) => ({
      kind: "aabb" as const,
      min,
      max: { x: min.x + w, y: min.y + h },
    }));
    const arbShape = fc.oneof(arbCircle, arbAABB);

    await fc.assert(
      fc.property(arbShape, arbShape, (s1, s2) => {
        expect(G.intersects(s1, s1)).toBe(true);
        expect(G.intersects(s1, s2)).toBe(G.intersects(s2, s1));
      })
    );
  });

  it("distingue colisão real na aresta vs. falso positivo na diagonal externa da quina (Circle x AABB)", () => {
    const box: G.AABB = { kind: "aabb", min: { x: 0, y: 0 }, max: { x: 10, y: 10 } };
    // Quina (10,10) até (13,14) tem distância exata 5 (triângulo 3-4-5):
    expect(G.intersects({ kind: "circle", center: { x: 13, y: 14 }, radius: 4.9 }, box)).toBe(false);
    expect(G.intersects({ kind: "circle", center: { x: 13, y: 14 }, radius: 5.1 }, box)).toBe(true);
    // Círculo exatamente sobre a quina (10,10):
    expect(G.intersects({ kind: "circle", center: { x: 10, y: 10 }, radius: 0.5 }, box)).toBe(true);
  });

});

describe("Dia 4 - Matrizes Afins 2D (Inversão & Composição)", () => {
  it("invert(M) * M recupera o ponto original para qualquer TRS invertível", async () => {
    await fc.assert(
      fc.property(
        coord, coord,
        fc.double({ min: -Math.PI * 2, max: Math.PI * 2, noNaN: true }),
        nonZeroScale, nonZeroScale,
        arbVec2,
        (tx, ty, angle, sx, sy, p) => {
          const m = M.compose(
            M.fromTranslation(tx, ty),
            M.compose(M.fromRotation(angle), M.fromScale(sx, sy))
          );
          const inv = M.invert(m);
          expect(inv).not.toBeNull();
          const roundtrip = M.applyToPoint(inv!, M.applyToPoint(m, p));
          expect(V.vecApproxEqual(roundtrip, p, 1e-3)).toBe(true);
        }
      )
    );
  });
  
  it("rotaciona (1, 0) em +90 graus para (0, 1) e retorna null para matriz singular (escala 0)", () => {
    const rot90 = M.fromRotation(Math.PI / 2);
    expect(V.vecApproxEqual(M.applyToPoint(rot90, { x: 1, y: 0 }), { x: 0, y: 1 })).toBe(true);
    expect(M.invert(M.fromScale(1, 0))).toBeNull();
  });

});

describe("Dia 5 - Curvas de Bézier Cúbicas & Comprimento de Arco Uniforme", () => {
  const arbCurve = fc.record({ p0: arbVec2, p1: arbVec2, p2: arbVec2, p3: arbVec2 });

  it("ancora perfeitamente em P0 (t=0) e P3 (t=1) e contida na AABB exata", async () => {
    await fc.assert(
      fc.property(arbCurve, fc.double({ min: 0, max: 1, noNaN: true }), (c, t) => {
        expect(V.vecApproxEqual(B.evalCubicDeCasteljau(c, 0).point, c.p0)).toBe(true);
        expect(V.vecApproxEqual(B.evalCubicDeCasteljau(c, 1).point, c.p3)).toBe(true);

        const pt = B.evalCubicDeCasteljau(c, t).point;
        const box = B.cubicBoundingBox(c);
        expect(pt.x).toBeGreaterThanOrEqual(box.min.x - 1e-4);
        expect(pt.x).toBeLessThanOrEqual(box.max.x + 1e-4);
        expect(pt.y).toBeGreaterThanOrEqual(box.min.y - 1e-4);
        expect(pt.y).toBeLessThanOrEqual(box.max.y + 1e-4);
      })
    );
  });

  it("LUT move com velocidade física uniforme mesmo em curva com controle assimétrico", () => {
    const skewed: B.CubicBezier = {
      p0: { x: 0, y: 0 },
      p1: { x: 2, y: 0 },
      p2: { x: 98, y: 0 },
      p3: { x: 100, y: 0 },
    };
    const lut = B.buildArcLengthLUT(skewed, 200);
    expect(V.approxEqual(lut.totalLength, 100, 1e-2)).toBe(true);
    const mid = B.getPointAtDistance(skewed, lut, 50);
    expect(V.approxEqual(mid.x, 50, 0.5)).toBe(true);
  });
});
