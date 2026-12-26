import type { Vec2 } from "./vec2";

export type Circle = Readonly<{ kind: "circle"; center: Vec2; radius: number }>;
export type AABB = Readonly<{ kind: "aabb"; min: Vec2; max: Vec2 }>;
export type Shape2D = Circle | AABB;

const todo = (): never => { throw new Error("TODO"); };

export function lerp(_a: number, _b: number, _t: number): number { return todo(); }
export function clamp(_val: number, _min: number, _max: number): number { return todo(); }
export function invLerp(_a: number, _b: number, _val: number): number { return todo(); }
export function remap(_inMin: number, _inMax: number, _outMin: number, _outMax: number, _val: number): number { return todo(); }
export function intersects(_a: Shape2D, _b: Shape2D): boolean { return todo(); }
