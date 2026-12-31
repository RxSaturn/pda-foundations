export type Vec2 = Readonly<{ x: number; y: number }>;
export const EPSILON = 1e-6;

/** 
 * Simply a way to get two number (x,y) and combine them into a meaningful way
 * a Vector2D [x,y] representing a point in 2D Space.
 * */
export function vec2(x: number, y: number): Vec2{ 
  return {x,y};
}

/** 
 * Check if minimum distance between two any values (x1-x2) or (y1-y2)
 * is less or equal to our EPSILON (Minimum threshold) if they're more than
 * it's OK, if it's less (Close to Zero) we return TRUE and flag it!
 * */
export function approxEqual(a: number, b: number, eps = EPSILON): boolean{
  return (Math.abs(a - b) <= eps);
}

/** 
 * Check if the distance between 2 Vectors in both axis (x,y) is less or equal 
 * to our EPSILON (Minimum threshold).
 * - If BOTH pass (true && true) <=> returns TRUE (Vectors are basically equal / same point!)
 * - If either fails <=> returns FALSE (they are too far apart).
 * */
export function vecApproxEqual(a: Vec2, b: Vec2, eps = EPSILON): boolean{ 
  return approxEqual(a.x, b.x, eps) && approxEqual(a.y, b.y, eps);
}

/** [
 * Sum Operation of any two Vectors (tip-to-tail) [->->]
 * We add each each Vector axis (x,y) to each other and 
 * we get a new Vector2D that's the combination of both.
 * */
export function add(a: Vec2, b: Vec2): Vec2{ 
  return vec2(a.x + b.x, a.y + b.y);
}

/** 
 * Subtraction (Difference) of any two Vectors (tip-to-inverse) [-><-]
 * We have one Vector (A) and compare the distance of each axis (x,y)
 * to another (B), the difference is the distance between then.
 * Creating a new Difference Vector2D.
 * */
export function sub(a: Vec2, b: Vec2): Vec2{ 
  return vec2(a.x - b.x, a.y - b.y);
}

/** 
 * Any Operation of Multiplication (✕) or Division (／)
 * sits in the same universe, of scaling (SCALE).
 * For that we get both axis (x,y) and see how much we
 * scale them by (S) that returns the new scaled Vector2D. 
 * */
export function scale(v: Vec2, s: number): Vec2{ 
  return vec2(v.x *s , v.y *s);
}

/** 
 * To find the length of a Vector we can multiply each axis by each other
 * (x ✕ x , y ✕ y), this will transform them into the "Universe of Squares" □.
 * Where direction and position is ignored (independent of sign [+ or -]), 
 * returning only the length inside of that Square/Box ⧄.
 * */
export function lengthSq(v: Vec2): number{ 
  return (v.x * v.x) + (v.y * v.y);
}

/** 
 * Since to find the length in a Vector requires we step in a universe
 * where the scale is different (Squares ⧄) to return back to our Coordinate
 * system we can simply take the Square Root (Math.sqrt), returning our
 * true magnitude (length).
 * */
export function length(v: Vec2): number{ 
  return Math.sqrt(lengthSq(v));
}

/** 
 * "True distance" between any two Vectors (A and B).
 * First we sub() them to get the difference Vector (the gap between them),
 * then we take its length() to find the real line distance.
 * */
export function distance(a: Vec2, b: Vec2): number{
  return length(sub(a,b));
}

/** 
 * Shrinks or stretches a Vector into a pure Direction Unit (<- -1),(1 ->).
 * We scale it by (1 / length) where we shrink the whole magnitude (length) into the 
 * space of 1, but the result keeps pointing the exact same way in that scaled circle ⊕. 
 * 
 * If the Vector is basically zero (<= EPSILON), 
 * we return (0,0) to avoid dividing by zero!
 * */
export function normalize(v: Vec2): Vec2{
  const len = length(v);      // Finds the Magnitude (length)

  if(len <= EPSILON){
    return vec2(0,0);         // Returns (0,0) if Close to Zero
  } else {
    return scale(v, (1/len)); // Scales in Unit 1 if otherwise
  };
}

/** 
 * Multiply matching axis (x ✕ x) from two Vectors (A and B) and sum (+) them up.
 * It tells us how "aligned" those two Vectors are:
 * - [+] <=> pointing same way;
 * - [0] <=> perpendicular (90° deg)
 * - [-] <=> pointing opposite ways
 * */
export function dot(a: Vec2, b: Vec2): number{ 
  return (a.x * b.x) + (a.y * b.y);
}

/** 
 * Cross-multiply axis (x ✕ y) from two Vectors (A and B) and find the difference (-).
 * Gives us the signed area [+ or -] between both Vectors, to know if 
 * Vector B is to the left <- (+) or right (-) -> of Vector A.
 * */
export function cross2D(a: Vec2, b: Vec2): number{ 
  return (a.x * b.y) - (b.x * a.y);
}

/** 
 * Casts the "shadow" (projection) of Vector A -> Vector B (onto).
 * 
 * `In the Squared Universe □:`
 * - First we check if (onto) isn't near zero (using epSQ).
 * - Since (onto) might not be normalized, we divide (／) dot(a, onto) by lengthOnto
 *   and scale ✕ (onto) by that factor.
 * 
 * Dividing by lengthOnto bypasses the need for Math.sqrt (no need to leave □),
 * while keeping the exact shadow length and direction!
 * */
export function project(a: Vec2, onto: Vec2): Vec2{ 
  const lengthOnto = lengthSq(onto);  // Get the length of Onto (Know how big it's)
  const epSQ = EPSILON*EPSILON;       // Brings our EPSILON to the "Universe of Squares" as well

  if(lengthOnto < epSQ){              // Check if (onto) isn't near zero (in the "Universe of Squares")
    return vec2(0,0);
  } else {
    return scale(onto, 
      (dot(a,onto) /lengthOnto)); 
  };
}

/** 
 * Checks if a target point (targetPos) is inside an observer's Field of View (FOV) cone.
 * 
 * When both Vectors are normalized into the Unit Circle ⊕ (length = 1),
 * their Dot Product equals cos(angle) between them:
 * - [1]  <=> 0°   (looking straight at target)
 * - [0]  <=> 90°  (sideways)
 * - [-1] <=> 180° (behind)
 * 
 * Since observerForward cuts right through the middle of the FOV cone,
 * the max angle to either edge is half the FOV (fovRadians * 0.5).
 * Smaller angle = Bigger cosine, so if (dot >= cos(halfFOV)), target is inside!
 * */
export function isInsideVisionCone(
  observerPos: Vec2,
  observerForward: Vec2,
  targetPos: Vec2,
  fovRadians: number
): boolean{

  const epSQ = EPSILON*EPSILON;                 // Brings our EPSILON to the "Universe of Squares" (Easier to compare Distances)

  if(lengthSq(observerForward) < epSQ){         // If "Real Distance" of Observer's Vector is Close to Zero (0)
    return false;
  };

  const toTarget = sub(targetPos,observerPos);  // We get the Difference Vector (Distance) of the positions of both Target >-< Observer

  if(lengthSq(toTarget) < epSQ){                // If the Distance between (Target >-< Observer) is Close to Zero, then they're almost kissing
    return true;                                // It's True! OK
  };

  const obFwd = normalize(observerForward);     // Normalized Observer Direction [-1,1], (We only care to know the direction it's pointing)
  const direction = normalize(toTarget);        // Normalized Target Direction [-1,1], (We only care to know the direction it's pointing)

  return (
    dot(obFwd, direction) + EPSILON             // Alignment in Unit Circle ⊕ (+ EPSILON forgives edge rounding)
    >= Math.cos(fovRadians * 0.5)               // Bigger cosine <=> smaller angle than half-FOV edge (Inside!)
  );
};
