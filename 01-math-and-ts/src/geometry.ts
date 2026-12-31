import {EPSILON, lengthSq, sub, vec2, type Vec2} from "./vec2";

export type Circle = Readonly<{ kind: "circle"; center: Vec2; radius: number }>;
export type AABB = Readonly<{ kind: "aabb"; min: Vec2; max: Vec2 }>;
export type Shape2D = Circle | AABB;

/**
 * Blends between two properties (A,B) over the fraction of change T getting
 * the difference from a to b, the scaling based in T with A as the initial 
 * possible value and B as the Maximum. The returned value (val) in that scale (A,B).
 * @param a First Property
 * @param b Second Property
 * @param t Scale (%) [0-1] 
 * @returns Interpolated Value in (A,B)
 */
export function lerp(a: number, b: number, t: number): number { 
    return a + (b - a) * t; 
}

/**
 * Clamps or restricts between two values into minimum and maximum
 * denominators, anything below or above will be limited to that value band,
 * avoiding under and overflows.
 * @param val Input Value
 * @param min Minimum plateau
 * @param max Maximum celling
 * @returns Clamped/bounded value within [min, max]
 */
export function clamp(val: number, min: number, max: number): number { 
    return Math.min(Math.max(val,min),max);
}

/**
 * Inverse of "lerp". We get an % based in the difference between the
 * properties A to B, checking with the value (val) of the input, 
 * to see how much of the range(%) that value represents, returning T.
 * @param a Range Start
 * @param b Range End
 * @param val Input Value 
 * @returns T <- Scale of the value based on our range
 */
export function invLerp(a: number, b: number, val: number): number {
    if (Math.abs(b - a) < EPSILON){
        return 0;
    } else {
        return (val - a) / (b - a); 
    }
}

/**
 * Pipeline that returns an Output Value (oVal) based in the scale of 
 * the Input (inMin,inMax) over the value of the Input (val). 
 * Then comparing the result  with the Output range/band (outMin,OutMax).
 * Running like a sequence of invLerp -> lerp.
 * @param inMin Minimum input value (invLerp)
 * @param inMax Maximum input value (invLerp)
 * @param outMin Minium output value (lerp)
 * @param outMax Maximum output value (lerp)
 * @param val Input value (invLerp)
 * @returns Output value (lerp)
 */
export function remap(inMin: number, inMax: number, outMin: number, outMax: number, val: number): number {
    const t = invLerp(inMin,inMax,val);
    return lerp(outMin,outMax,t); 
}

/**
 * Auxiliary function to check Circle <-> Circle collision
 */
function circleCircle(a: Circle, b: Circle): boolean {
    const abRadius = (a.radius + b.radius) ** 2;
    return lengthSq(sub(a.center,b.center)) <= abRadius;
}

/**
 * Auxiliary function to check Circle <-> AABB collision
 */
function circleAABB(a: Circle, b: AABB): boolean {
    const closest = vec2(
        clamp(a.center.x, b.min.x, b.max.x),
        clamp(a.center.y, b.min.y, b.max.y)
    );
    const r = a.radius;
    return lengthSq(sub(closest,a.center)) <= r * r;
}

/**
 * Auxiliary function to check AABB <-> AABB collision
 */
function aabbAABB(a: AABB, b:AABB): boolean {
    return (
        a.min.x <= b.max.x &&
        a.max.x >= b.min.x &&
        a.min.y <= b.max.y &&
        a.max.y >= b.min.y
    );
}

/**
 * Checks what type of shapes we have (Circle | AABB)
 * then call auxiliary functions to check their collisions
 */
export function intersects(a: Shape2D, b: Shape2D): boolean { 
    switch(a.kind){
        case "circle":
            switch(b.kind){
                case "circle":
                    return circleCircle(a,b);
                case "aabb":
                    return circleAABB(a,b);
            }

        case "aabb":
            switch(b.kind){
                case "circle":
                    return circleAABB(b,a);
                case "aabb":
                    return aabbAABB(a,b);
            }

        default:
            const _exhaustiveCheck: never = a;
            return _exhaustiveCheck;
    }
}