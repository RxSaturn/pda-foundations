import {EPSILON, lengthSq, sub, vec2, type Vec2} from "./vec2";

export type Circle = Readonly<{ kind: "circle"; center: Vec2; radius: number }>;
export type AABB = Readonly<{ kind: "aabb"; min: Vec2; max: Vec2 }>;
export type Shape2D = Circle | AABB;

/**
 * Linearly blends between two values (a -> b) using a fraction (t).
 * We find the total gap (difference) (b - a), scale ✕ by t, and "walk" that distance starting from a:
 * - t = 0   <=> a (Start)
 * - t = 0.5 <=> midpoint
 * - t = 1   <=> b (End)
 * @param a Start value (0%)
 * @param b End value (100%)
 * @param t Blend factor (%) usually in |0 <-> 1|
 * @returns Interpolated value along (a -> b)
 */
export function lerp(a: number, b: number, t: number): number { 
    return a + (b - a) * t; 
}

/**
 * Locks a value inside a safe band [min, max] (floor and ceiling).
 * Anything below min snaps |min <-|;
 * Anything above max snaps |-> max|;
 * preventing underflow and overflow.
 * @param val Input value
 * @param min Minimum floor     |<-|
 * @param max Maximum ceiling   |->|
 * @returns Bounded value locked within |min <-> max|
 */
export function clamp(val: number, min: number, max: number): number { 
    return Math.min(
        Math.max(val,min),
        max);
}

/**
 * The exact inverse of lerp (Value -> %).
 * Given a range (a |->| b) and an input (val), finds how far along that range
 * val sits as a normalized fraction t [0 -> 1].
 * @param a Range start |->
 * @param b Range end <-|
 * @param val Input value
 * @returns Normalized position t (%) inside [a, b]
 */
export function invLerp(a: number, b: number, val: number): number {
    if (Math.abs(b - a) < EPSILON){             // If range is basically 0 (a == b), avoid division by zero
        return 0;
    } else {
        return (val - a) / (b - a);             // Distance walked from a -> divided (／) by total range size (a |-| b)
    }
}

/**
 * Translates a value from one range [inMin, inMax] into another [outMin, outMax].
 * Works as a 2-step pipeline:
 * 
 * 1. invLerp: converts "val" from Input range -> (t) 
 * 2. lerp:    projects that % (t) -> Output range
 * @param inMin |min <-| input value (invLerp)
 * @param inMax |-> max| input value (invLerp)
 * 
 * @param outMin |min <-| output value (lerp)
 * @param outMax |-> max| output value (lerp)
 * 
 * @param val Input value to convert
 * @returns Remapped value in |outMin <-> outMax|
 */
export function remap(inMin: number, inMax: number, outMin: number, outMax: number, val: number): number {
    const t = invLerp(inMin,inMax,val);         // Step 1: Find % position in the Input band
    return lerp(outMin,outMax,t);               // Step 2: Apply that same % to the Output band
}

/**
 * Checks Circle ○ <-> ○ Circle collision.
 * 
 * `In the Squared Universe □:`
 * Two circles touch/overlap if the distance between their "centers" is <= (rA + rB).
 * By squaring the sum of radii (rA + rB)², we compare directly against lengthSq.
 */
function circleCircle(a: Circle, b: Circle): boolean {
    const abRadius = (a.radius + b.radius) ** 2;        // Combined reach of both radii, brought to the Squared Universe □
    return lengthSq(sub(a.center,b.center)) <= abRadius; // [Distance² (CenterA >-< CenterB) <= Combined Radius²] <=> Overlap!
}

/**
 * Checks Circle ○ <-> □ AABB (Axis-Aligned Bounding Box) collision.
 * 
 * 1. Take the Circle's "center" and clamp() it inside the Box's [min, max] bounds.
 *    This snaps it to the exact closest point on (or inside) the Box □.
 * 2. In the Squared Universe □, check if that closest point is within the Circle's radius².
 */
function circleAABB(a: Circle, b: AABB): boolean {
    const closest = vec2(
        clamp(a.center.x, b.min.x, b.max.x),            // Closest X on the Box □ to the Circle's center
        clamp(a.center.y, b.min.y, b.max.y)             // Closest Y on the Box □ to the Circle's center
    );
    const r = a.radius;
    return lengthSq(sub(closest,a.center)) <= r * r;    // [Distance² (ClosestPoint >-< Center) <= Radius²] <=> Overlap!
}

/**
 * Checks AABB □ <-> □ AABB collision.
 * 
 * Two boxes collide ONLY if their projections overlap on BOTH axes simultaneously:
 * - X-axis overlap: A's left <= B's right  &&  A's right >= B's left
 * - Y-axis overlap: A's bottom <= B's top  &&  A's top >= B's bottom
 * If there's a gap on any single axis, they are separated (returns FALSE).
 */
function aabbAABB(a: AABB, b:AABB): boolean {
    return (
        a.min.x <= b.max.x &&                           // A is not completely to the -> of B
        a.max.x >= b.min.x &&                           // A is not completely to the <- of B
        a.min.y <= b.max.y &&                           // A is not completely ↑ B
        a.max.y >= b.min.y                              // A is not completely ↓ B
    );
}

/**
 * Exhaustive collision router for any two Shape2D primitives (Circle ○ | AABB □).
 * Inspects "kind" on both shapes and dispatches to the matching narrow-phase check.
 */
export function intersects(a: Shape2D, b: Shape2D): boolean { 
    switch(a.kind){
        case "circle":
            switch(b.kind){
                case "circle":
                    return circleCircle(a,b);           // ○ <-> ○
                case "aabb":
                    return circleAABB(a,b);             // ○ <-> □
            }

        case "aabb":
            switch(b.kind){
                case "circle":
                    return circleAABB(b,a);             // □ <-> ○ (flip args to reuse circleAABB)
                case "aabb":
                    return aabbAABB(a,b);               // □ <-> □
            }

        default:
            const _exhaustiveCheck: never = a;          // Compile-time safety net: TS errors if a new Shape2D is added
            return _exhaustiveCheck;
    }
}
