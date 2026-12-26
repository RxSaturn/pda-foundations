export type Vec2 = Readonly<{ x: number; y: number }>;
export const EPSILON = 1e-6;

const todo = (): never => { throw new Error("TODO");};

export function vec2(x: number, y: number): Vec2{ 
  return {x,y};
}// Vector2D with coords x & y (Used as our Vec2 Type for Vector Operations)

export function approxEqual(a: number, b: number, eps = EPSILON): boolean{
  return (Math.abs(a - b) <= eps);
}// Validate minimum distance between any vectors a & b

export function vecApproxEqual(a: Vec2, b: Vec2, eps = EPSILON): boolean{ 
  return approxEqual(a.x, b.x, eps) && approxEqual(a.y, b.y, eps);
}// Validate minimum distance between any Vector2D a & b

export function add(a: Vec2, b: Vec2): Vec2{ 
  return vec2(a.x + b.x, a.y + b.y);
}// Sum Operation of any two Vectors (tip-to-tail)

export function sub(a: Vec2, b: Vec2): Vec2{ 
  return vec2(a.x - b.x, a.y - b.y);
}// Subtraction (Difference) of any two Vectors (tip-to-inverse)

export function scale(v: Vec2, s: number): Vec2{ 
  return vec2(v.x * s, v.y *s);
}// Scales (* or /) by the value of s

export function lengthSq(v: Vec2): number{ 
  return v.x*v.x + v.y*v.y;
}// Distance without Sqrt root

export function length(v: Vec2): number{ 
  return Math.sqrt(lengthSq(v));
}// True "Magnitude" of the Distance (Sqrt Rooted)

export function distance(a: Vec2, b: Vec2): number{
  return length(sub(a,b));
}/* Distance between any two Vectors. We sub() to find the difference
    Then we look for the true magnitude (Distance) */

export function normalize(v: Vec2): Vec2{
  const len = length(v); // Finds the Magnitude

  if(len <= EPSILON){
    return vec2(0,0);
  }else{
    return scale(v, 1/len);
  };
}/* Normalizes in a single Unit(-1,1) using Scaling(vector, 1/magnitude) 
    or 0 if it's less than our limit (EPSILON) */

export function dot(_a: Vec2, _b: Vec2): number{ 
  return todo();
}

export function cross2D(_a: Vec2, _b: Vec2): number{ 
  return todo();
}

export function project(_a: Vec2, _onto: Vec2): Vec2{ 
  return todo();
}

export function isInsideVisionCone(
  _observerPos: Vec2,
  _observerForward: Vec2,
  _targetPos: Vec2,
  _fovRadians: number
): boolean{
  return todo();
}
