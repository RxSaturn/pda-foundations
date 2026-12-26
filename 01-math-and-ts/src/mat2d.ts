import type { Vec2 } from "./vec2";

export type Mat2D = Readonly<[number, number, number, number, number, number]>;

const todo = (): never => { throw new Error("TODO"); };

export function identity(): Mat2D { return todo(); }
export function fromTranslation(_tx: number, _ty: number): Mat2D { return todo(); }
export function fromRotation(_radians: number): Mat2D { return todo(); }
export function fromScale(_sx: number, _sy: number): Mat2D { return todo(); }
export function compose(_outer: Mat2D, _inner: Mat2D): Mat2D { return todo(); }
export function applyToPoint(_m: Mat2D, _p: Vec2): Vec2 { return todo(); }
export function invert(_m: Mat2D): Mat2D | null { return todo(); }
