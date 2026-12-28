/**
 * Typifier
 *
 * The javascript library to get or check the type of a given variable.
 */
declare class Typifier {
    /**
     * Get the version of the used library.
     *
     * @example
     * Typifier.getVersion(); // => "0.3.0"
     */
    static getVersion(): string;

    /**
     * Check if given variable is of type Array.
     *
     * @example
     * Typifier.isArray([1, 2, 3]);     // => true
     * Typifier.isArray({ a: 1, b: 2 }); // => false
     */
    static isArray(value: unknown): value is unknown[];

    /**
     * Check if given variable is of type Object.
     *
     * @example
     * Typifier.isObject({ a: 1, b: 2 }); // => true
     * Typifier.isObject([1, 2, 3]);      // => false
     */
    static isObject(value: unknown): value is Record<string, unknown>;

    /**
     * Check if given variable is of type string (primitive).
     *
     * @example
     * Typifier.isString('hello');             // => true
     * Typifier.isString(new String('hello')); // => false
     */
    static isString(value: unknown): value is string;

    /**
     * Check if given variable is of type String (class instance).
     *
     * @example
     * Typifier.isStringClass(new String('hello')); // => true
     * Typifier.isStringClass('hello');             // => false
     */
    static isStringClass(value: unknown): value is String;

    /**
     * Check if given variable is of type number (primitive).
     *
     * @example
     * Typifier.isNumber(123);             // => true
     * Typifier.isNumber(new Number(123)); // => false
     * Typifier.isNumber(NaN);             // => false
     * Typifier.isNumber(Infinity);        // => false
     */
    static isNumber(value: unknown): value is number;

    /**
     * Check if given variable is of type Number (class instance).
     *
     * @example
     * Typifier.isNumberClass(new Number(123)); // => true
     * Typifier.isNumberClass(123);             // => false
     */
    static isNumberClass(value: unknown): value is Number;

    /**
     * Check if given variable is a valid number inside a string that evaluates to a number in JavaScript.
     *
     * @example
     * Typifier.isNumberString('200');     // => true
     * Typifier.isNumberString('500_000'); // => true
     * Typifier.isNumberString('0x12F');   // => true
     * Typifier.isNumberString('hello');   // => false
     */
    static isNumberString(value: unknown): value is string | String;

    /**
     * Check if given variable is of type Date.
     *
     * @example
     * Typifier.isDate(new Date());  // => true
     * Typifier.isDate('2024-01-01'); // => false
     */
    static isDate(value: unknown): value is Date;

    /**
     * Check if given variable is of type RegExp.
     *
     * @example
     * Typifier.isRegExp(/abc/); // => true
     * Typifier.isRegExp('abc'); // => false
     */
    static isRegExp(value: unknown): value is RegExp;

    /**
     * Check if given variable is of type NaN.
     *
     * @example
     * Typifier.isNaN(NaN);   // => true
     * Typifier.isNaN('NaN'); // => false
     */
    static isNaN(value: unknown): value is number;

    /**
     * Check if given variable is of type Infinity.
     *
     * @example
     * Typifier.isInfinity(Infinity);  // => true
     * Typifier.isInfinity(-Infinity); // => false
     */
    static isInfinity(value: unknown): value is number;

    /**
     * Check if given variable is of type negative -Infinity.
     *
     * @example
     * Typifier.isNegativeInfinity(-Infinity); // => true
     * Typifier.isNegativeInfinity(Infinity);  // => false
     */
    static isNegativeInfinity(value: unknown): value is number;

    /**
     * Check if given variable is of type undefined.
     *
     * @example
     * Typifier.isUndefined(undefined); // => true
     * Typifier.isUndefined(null);      // => false
     */
    static isUndefined(value: unknown): value is undefined;

    /**
     * Check if given variable is of type null.
     *
     * @example
     * Typifier.isNull(null);      // => true
     * Typifier.isNull(undefined); // => false
     */
    static isNull(value: unknown): value is null;

    /**
     * Check if given variable is of type boolean (primitive).
     *
     * @example
     * Typifier.isBoolean(true);              // => true
     * Typifier.isBoolean(new Boolean(true)); // => false
     */
    static isBoolean(value: unknown): value is boolean;

    /**
     * Check if given variable is of type Boolean (class instance).
     *
     * @example
     * Typifier.isBooleanClass(new Boolean(true)); // => true
     * Typifier.isBooleanClass(true);              // => false
     */
    static isBooleanClass(value: unknown): value is Boolean;

    /**
     * Check if given variable is of type function.
     *
     * @example
     * Typifier.isFunction(() => {});     // => true
     * Typifier.isFunction(class A {});   // => false
     */
    static isFunction(value: unknown): value is Function;

    /**
     * Check if given variable is of type class.
     *
     * @example
     * Typifier.isClass(class A {}); // => true
     * Typifier.isClass(() => {});   // => false
     */
    static isClass(value: unknown): value is new (...args: any[]) => any;

    /**
     * Check if the given value is of the given type.
     *
     * @example
     * Typifier.is('Array', [1, 2, 3]); // => true
     * Typifier.is('string', 'hello');  // => true
     */
    static is(type: Typifier.TypeName, value: unknown): boolean;

    /**
     * Check if the given variable is set (is not `undefined` or `null`).
     * Valid values like `false`, an empty string, or `0` return `true`.
     *
     * @example
     * Typifier.isSet(0);         // => true
     * Typifier.isSet(null);      // => false
     * Typifier.isSet(undefined); // => false
     */
    static isSet<T>(variable: T): variable is NonNullable<T>;

    /**
     * Get the type of the given value.
     * Primitive types are lower case; class/object types are PascalCase.
     *
     * @example
     * Typifier.getType([1, 2, 3]); // => 'Array'
     * Typifier.getType('hello');   // => 'string'
     */
    static getType(value: unknown): Typifier.TypeName;
}

declare namespace Typifier {
    type BuiltinTypeName =
        | 'Array'
        | 'Object'
        | 'string'
        | 'String'
        | 'number'
        | 'Number'
        | 'Date'
        | 'RegExp'
        | 'NaN'
        | 'Infinity'
        | '-Infinity'
        | 'undefined'
        | 'null'
        | 'boolean'
        | 'Boolean'
        | 'function'
        | 'class';

    type TypeName = BuiltinTypeName | (string & {});
}

export = Typifier;
