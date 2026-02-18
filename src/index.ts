import type { Modding } from "@flamework/core";

type IsExactlyBoolean<T> = [T] extends [boolean] ? ([boolean] extends [T] ? true : false) : false;

type DefaultMetadata<T> = T extends null | undefined
  ? undefined
  : [T] extends [{ readonly _default?: infer V }]
  ? V
  : [T] extends [number]
  ? 0
  : [T] extends [string]
  ? ""
  : IsExactlyBoolean<T> extends true
  ? false
  : [T] extends [unknown[]]
  ? []
  : [T] extends [object]
  ? { [K in keyof T]-?: DefaultMetadata<T[K]> }
  : never;

export type Default<T, Default extends T> = T & { readonly _default?: Default };

/** @metadata macro */
export function defaults<T>(meta?: Modding.Many<DefaultMetadata<T>>): T {
  return meta as never;
}

interface MyStruct {
  readonly id: Default<number, 1>;
  readonly info: {
    readonly name: Default<string, "John Doe">;
    readonly age: number;
  };
}

const x: MyStruct = defaults();