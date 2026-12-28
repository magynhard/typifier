import Typifier, { type BuiltinTypeName, type TypeName } from 'typifier';

const version: string = Typifier.getVersion();
const builtin: BuiltinTypeName = 'Array';
const detected: TypeName = Typifier.getType({ a: 1 });
const isMatch: boolean = Typifier.is(builtin, [1, 2, 3]);
const isCustom: boolean = Typifier.is('MyCustomClass', {});

declare const unknownValue: unknown;
declare const maybeString: string | null | undefined;

if (Typifier.isArray(unknownValue)) {
    const arr: unknown[] = unknownValue;
    void arr.length;
}
if (Typifier.isObject(unknownValue)) {
    const obj: Record<string, unknown> = unknownValue;
    void obj['a'];
}
if (Typifier.isString(unknownValue)) {
    const str: string = unknownValue;
    void str.toUpperCase();
}
if (Typifier.isStringClass(unknownValue)) {
    const strObj: String = unknownValue;
    void strObj.valueOf();
}
if (Typifier.isNumber(unknownValue)) {
    const num: number = unknownValue;
    void num.toFixed(2);
}
if (Typifier.isNumberClass(unknownValue)) {
    const numObj: Number = unknownValue;
    void numObj.valueOf();
}
if (Typifier.isNumberString(unknownValue)) {
    const numStr: string | String = unknownValue;
    void numStr.valueOf();
}
if (Typifier.isDate(unknownValue)) {
    const dt: Date = unknownValue;
    void dt.getTime();
}
if (Typifier.isRegExp(unknownValue)) {
    const re: RegExp = unknownValue;
    void re.source;
}
if (Typifier.isNaN(unknownValue)) {
    const nanVal: number = unknownValue;
    void nanVal;
}
if (Typifier.isInfinity(unknownValue)) {
    const infVal: number = unknownValue;
    void infVal;
}
if (Typifier.isNegativeInfinity(unknownValue)) {
    const negInfVal: number = unknownValue;
    void negInfVal;
}
if (Typifier.isUndefined(unknownValue)) {
    const undef: undefined = unknownValue;
    void undef;
}
if (Typifier.isNull(unknownValue)) {
    const nul: null = unknownValue;
    void nul;
}
if (Typifier.isBoolean(unknownValue)) {
    const bool: boolean = unknownValue;
    void bool;
}
if (Typifier.isBooleanClass(unknownValue)) {
    const boolObj: Boolean = unknownValue;
    void boolObj.valueOf();
}
if (Typifier.isFunction(unknownValue)) {
    const fn: Function = unknownValue;
    void fn.name;
}
if (Typifier.isClass(unknownValue)) {
    const Ctor: new (...args: any[]) => any = unknownValue;
    void new Ctor();
}
if (Typifier.isSet(maybeString)) {
    const present: string = maybeString;
    void present.length;
}

void [version, detected, isMatch, isCustom];
