import type { Modding } from "@flamework/core";

type IsExactlyBoolean<T> = [T] extends [boolean] ? ([boolean] extends [T] ? true : false) : false;
type DefaultMap<T extends object> = {
  [K in keyof T]: DefaultMetadata<T[K]>;
};

type DefaultMetadata<T> = undefined extends T
  ? undefined
  : null extends T
  ? undefined
  : ["_default", T] extends [keyof T, { readonly _default?: infer V }]
  ? V
  : [T] extends [number]
  ? 0
  : [T] extends [string]
  ? ""
  : IsExactlyBoolean<T> extends true
  ? false
  : [T] extends [unknown[]]
  ? T extends { length: number } ? DefaultMap<T> : []
  : [T] extends [object]
  ? DefaultMap<T>
  : never;

export type Default<T, Default extends T> = T & { readonly _default?: Default };

/** @metadata macro */
export function defaults<T>(meta?: Modding.Many<DefaultMetadata<T>>): T {
  return meta as never;
}