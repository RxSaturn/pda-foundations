import type { Vec2 } from "./vec2";
import type { AABB } from "./geometry";

export type CubicBezier = Readonly<{ p0: Vec2; p1: Vec2; p2: Vec2; p3: Vec2 }>;
export type DeCasteljauStep = Readonly<{
  q0: Vec2; q1: Vec2; q2: Vec2;
  r0: Vec2; r1: Vec2;
  point: Vec2;
}>;
export type ArcLengthLUT = Readonly<{
  totalLength: number;
  ts: ReadonlyArray<number>;
  lengths: ReadonlyArray<number>;
}>;

const todo = (): never => { throw new Error("TODO"); };

export function evalCubicDeCasteljau(_curve: CubicBezier, _t: number): DeCasteljauStep { return todo(); }
export function evalCubicTangent(_curve: CubicBezier, _t: number): Vec2 { return todo(); }
export function evalCubicNormal(_curve: CubicBezier, _t: number): Vec2 { return todo(); }
export function cubicBoundingBox(_curve: CubicBezier): AABB { return todo(); }
export function buildArcLengthLUT(_curve: CubicBezier, _samples = 100): ArcLengthLUT { return todo(); }
export function getPointAtDistance(_curve: CubicBezier, _lut: ArcLengthLUT, _distance: number): Vec2 { return todo(); }
