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

export function dot(a: Vec2, b: Vec2): number{ 
  return a.x*b.x + a.y*b.y;
}// Multiply both coords and then sum the results

export function cross2D(a: Vec2, b: Vec2): number{ 
  return a.x*b.y - b.x*a.y;
}// Cross Multiplication (X with Y) then subtraction of the difference

export function project(a: Vec2, onto: Vec2): Vec2{ 
  const disOnto = lengthSq(onto);

  if(disOnto < EPSILON * EPSILON){
    return vec2(0,0);
  }else{
    return scale(onto, dot(a,onto)/disOnto); 
  };
}/* Projection of one Vector into another (onto), verifying if it's bigger than 0,
    if yes, we need to consider it's not normalized, so we get the scale of the projection 
    on top of the Dot Product() of both Vectors*/

export function isInsideVisionCone(
  observerPos: Vec2,
  observerForward: Vec2,
  targetPos: Vec2,
  fovRadians: number
): boolean{

  if(lengthSq(observerForward) < EPSILON*EPSILON){ //If Vector of Observer is near 0
    return false;
  };

  const toTarget = sub(targetPos,observerPos);  //Difference (Vector) of Target to Observer
  if(lengthSq(toTarget) < EPSILON*EPSILON){     //If distance minimum (OK)  
    return true;
  };

  const obFwd = normalize(observerForward);     //Normalized Observer Vector
  const direction = normalize(toTarget);        //Normalized Target Vector (Difference)

  return (dot(obFwd,direction) + EPSILON >= Math.cos(fovRadians*0.5)); //If inbounds of the FOV (OK)
};
