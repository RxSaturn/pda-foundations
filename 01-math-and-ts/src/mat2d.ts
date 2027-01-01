import { EPSILON, vec2, type Vec2 } from "./vec2";

/**
 * 2D Affine Transformation Matrix: [a, b, c, d, tx, ty]
 * Represents a 2D coordinate space through its basis vectors:
 * - (a, b)   <=> î (X-axis basis ->)
 * - (c, d)   <=> ĵ (Y-axis basis ↑)
 * - (tx, ty) <=> Origin translation (offset)
 */
export type Mat2D = Readonly<[number, number, number, number, number, number]>;

/**
 * Keeps î (1, 0) ->, ĵ (0, 1) ↑, and Origin (0, 0).
 * Applying this to any Vector always returns the exact same point.
 * Proving that the Matrix is a way to represent Space.
 */
export function identity(): Mat2D {
    return [1, 0, 0, 1, 0, 0];
}

/**
 * Creates a Translation Matrix (shift).
 * Keeps î and ĵ untouched and moves the Origin by (tx, ty).
 * @param tx Horizontal shift (-> / <-)
 * @param ty Vertical shift (↑ / ↓)
 */
export function fromTranslation(tx: number, ty: number): Mat2D {
    return [1, 0, 0, 1, tx, ty];
}

/**
 * Creates a Rotation Matrix around the Origin in the Unit Circle ⊕.
 * - î (1, 0) -> (cos, sin)
 * - ĵ (0, 1) -> (-sin, cos)
 * @param radians Rotation angle in radians
 */
export function fromRotation(radians: number): Mat2D {
    const cos = Math.cos(radians);              // X on Unit Circle ⊕
    const sin = Math.sin(radians);              // Y on Unit Circle ⊕

    return [cos, sin, -sin, cos, 0, 0];
}

/**
 * Creates a Scale Matrix (stretch / shrink).
 * Multiplies (✕) î by sx & ĵ by sy.
 * @param sx Horizontal scale factor (î)
 * @param sy Vertical scale factor (ĵ)
 */
export function fromScale(sx: number, sy: number): Mat2D {
    return [sx, 0, 0, sy, 0, 0];
}

/**
 * Combines two Matrices into a single transformation pipeline:
 * Vector -> "inner" (runs 1st) -> "outer" (runs 2nd).
 * 
 * Transforms the basis vectors î [a2, b2], ĵ [c2, d2] and origin [tx2, ty2]
 * of "inner" through the space of "outer", creating a Composed Matrix.
 */
export function compose(outer: Mat2D, inner: Mat2D): Mat2D {   
    const [a1, b1, c1, d1, tx1, ty1] = outer;
    const [a2, b2, c2, d2, tx2, ty2] = inner;

    return [
        (a2 * a1  + b2  * c1),                  // New î (x)
        (a2 * b1  + b2  * d1),                  // New î (y)
        (c2 * a1  + d2  * c1),                  // New ĵ (x)
        (c2 * b1  + d2  * d1),                  // New ĵ (y)
        (tx2 * a1 + ty2 * c1 + tx1),            // New Origin (x)
        (tx2 * b1 + ty2 * d1 + ty1)             // New Origin (y)
    ];
}

/**
 * Transforms a Vector2D (p) into the space defined by Matrix (m).
 * Scales x along î, y along ĵ, and adds the translation offset (t[x,y]).
 * - (X,Y) <=> X *[î] + Y *[ĵ] + t
 */
export function applyToPoint(m: Mat2D, p: Vec2): Vec2 {
    const [a, b, c, d, tx, ty] = m;
    
    return vec2(
        (p.x * a + p.y * c + tx),  // Transformed X
        (p.x * b + p.y * d + ty)   // Transformed Y
    );
}

/**
 * Reverses a Matrix transformation (undo: M -> M⁻¹).
 * 
 * Uses the "determinant" (a*d - b*c), which is the signed area [+ or -] of the □ formed by î and ĵ:
 * 
 * - |det| < EPSILON <=> î and ĵ collapsed into 0 area (line/point), impossible to undo (null).
 * - Otherwise, divides (／) by "det" to restore original scale, flips î/ĵ, and reverses translation.
 */
export function invert(m: Mat2D): Mat2D | null {
    const [a, b, c, d, tx, ty] = m;
    const det = a * d - b * c;                  // Signed area of the □ formed by î and ĵ (2D cross product)

    if(Math.abs(det) < EPSILON){                // If area is near 0 <=> Matrix is singular (cannot be inverted)
        return null;
    } else {
        const invDet = 1/det;                   // Scale factor to bring area back to 1

        return [
            d *invDet, -b *invDet, -c *invDet, a *invDet,           // Inverted î and ĵ
            (c*ty - d*tx) *invDet, (b*tx - a*ty) *invDet            // Inverted translation offset
        ]
    }
}
