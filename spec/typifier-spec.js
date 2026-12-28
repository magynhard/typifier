import { createRequire } from 'node:module';
import { describe, it, expect, beforeEach } from 'vitest';

const require = createRequire(import.meta.url);
const Typifier = require('../src/typifier/typifier.js');

//----------------------------------------------------------------------------------------------------

describe('Typifier', function () {
    beforeEach(function () {
    });
    it('can return a version', function () {
        expect(Typifier.getVersion()).toContain('.');
    });
});

//----------------------------------------------------------------------------------------------------

describe('Typifier', function () {
    beforeEach(function () {
    });
    describe('.isNumber()', function () {
        it('can recognize valid numbers', function () {
            [1, 1.1, 1., .1, 500_000, 500.0_1, 1_5., 0x111, 0xA0F, 0x0].forEach((val) => {
                expect(Typifier.isNumber(val), String(val)).toEqual(true);
            });
        });
        it('can recognize invalid number (string)', function () {
            expect(Typifier.isNumber('1')).toEqual(false);
        });
        it('can recognize invalid number (null)', function () {
            expect(Typifier.isNumber(null)).toEqual(false);
        });
        it('can recognize invalid number (undefined)', function () {
            expect(Typifier.isNumber(undefined)).toEqual(false);
        });
        it('can recognize invalid number (object)', function () {
            expect(Typifier.isNumber({})).toEqual(false);
        });
        it('can recognize invalid number (NaN)', function () {
            expect(Typifier.isNumber(NaN)).toEqual(false);
        });
        it('can recognize invalid number (Infinity)', function () {
            expect(Typifier.isNumber(Infinity)).toEqual(false);
        });
    });
    describe('.isNumberClass()', function () {
        it('can recognize valid numbers classes', function () {
            [new Number(1), new Number(1.1), new Number(1.), new Number(.1), new Number(500_000), new Number(500.0_1), new Number(1_5.), new Number(0x111), new Number(0xA0F), new Number(0x0)].forEach((val) => {
                expect(Typifier.isNumberClass(val), String(val)).toEqual(true);
            });
        });
        it('can recognize invalid number class (string)', function () {
            expect(Typifier.isNumberClass('1')).toEqual(false);
        });
        it('can recognize invalid number class (null)', function () {
            expect(Typifier.isNumberClass(null)).toEqual(false);
        });
        it('can recognize invalid number class (undefined)', function () {
            expect(Typifier.isNumberClass(undefined)).toEqual(false);
        });
        it('can recognize invalid number class (object)', function () {
            expect(Typifier.isNumberClass({})).toEqual(false);
        });
        it('can recognize invalid number class (NaN)', function () {
            expect(Typifier.isNumberClass(NaN)).toEqual(false);
        });
        it('can recognize invalid number class (Infinity)', function () {
            expect(Typifier.isNumberClass(Infinity)).toEqual(false);
        });
    });
    describe('.isNumberString()', function () {
        it('can recognize valid number strings', function () {
            ['1', '1.1', '1.', '.1', '500_000', '500.0_1', '1_5.', '0x111', '0xA0F', '0x0'].forEach((val) => {
                expect(Typifier.isNumberString(val), String(val)).toEqual(true);
            });
        });
        it('can recognize invalid number strings', function () {
            ['.', '_1.1', '1._', 'number', 'null', '2,5', '0xA0G'].forEach((val) => {
                expect(Typifier.isNumberString(val), String(val)).toEqual(false);
            });
        });
        it('can recognize invalid number string (number)', function () {
            expect(Typifier.isNumberString(1)).toEqual(false);
        });
        it('can recognize invalid number string (null)', function () {
            expect(Typifier.isNumberString(null)).toEqual(false);
        });
        it('can recognize invalid number string (undefined)', function () {
            expect(Typifier.isNumberString(undefined)).toEqual(false);
        });
        it('can recognize invalid number string (object)', function () {
            expect(Typifier.isNumberString({})).toEqual(false);
        });
        it('can recognize invalid number string (NaN)', function () {
            expect(Typifier.isNumberString(NaN)).toEqual(false);
        });
        it('can recognize invalid number string (Infinity)', function () {
            expect(Typifier.isNumberString(Infinity)).toEqual(false);
        });
    });
    describe('.isNull()', function () {
        it('can recognize null value', function () {
            [null].forEach((val) => {
                expect(Typifier.isNull(val), String(val)).toEqual(true);
            });
        });
        it('can recognize invalid number string (number)', function () {
            expect(Typifier.isNull(1)).toEqual(false);
        });
        it('can recognize invalid number string (string)', function () {
            expect(Typifier.isNull('null')).toEqual(false);
        });
        it('can recognize invalid number string (undefined)', function () {
            expect(Typifier.isNull(undefined)).toEqual(false);
        });
        it('can recognize invalid number string (object)', function () {
            expect(Typifier.isNull({})).toEqual(false);
        });
        it('can recognize invalid number string (NaN)', function () {
            expect(Typifier.isNull(NaN)).toEqual(false);
        });
        it('can recognize invalid number string (Infinity)', function () {
            expect(Typifier.isNull(Infinity)).toEqual(false);
        });
    });
    describe('.isNaN()', function () {
        it('can recognize NaN value', function () {
            [NaN].forEach((val) => {
                expect(Typifier.isNaN(val), String(val)).toEqual(true);
            });
        });
        it('can recognize invalid NaN (number)', function () {
            expect(Typifier.isNaN(1)).toEqual(false);
        });
        it('can recognize invalid NaN (string)', function () {
            expect(Typifier.isNaN('null')).toEqual(false);
        });
        it('can recognize invalid NaN (undefined)', function () {
            expect(Typifier.isNaN(undefined)).toEqual(false);
        });
        it('can recognize invalid NaN (object)', function () {
            expect(Typifier.isNaN({})).toEqual(false);
        });
        it('can recognize invalid NaN (null)', function () {
            expect(Typifier.isNaN(null)).toEqual(false);
        });
        it('can recognize invalid NaN (Infinity)', function () {
            expect(Typifier.isNaN(Infinity)).toEqual(false);
        });
    });
    describe('.isInfinity()', function () {
        it('can recognize Infinity value', function () {
            [Infinity].forEach((val) => {
                expect(Typifier.isInfinity(val), String(val)).toEqual(true);
            });
        });
        it('can recognize invalid Infinity (number)', function () {
            expect(Typifier.isInfinity(1)).toEqual(false);
        });
        it('can recognize invalid Infinity (string)', function () {
            expect(Typifier.isInfinity('null')).toEqual(false);
        });
        it('can recognize invalid Infinity (undefined)', function () {
            expect(Typifier.isInfinity(undefined)).toEqual(false);
        });
        it('can recognize invalid Infinity (object)', function () {
            expect(Typifier.isInfinity({})).toEqual(false);
        });
        it('can recognize invalid Infinity (null)', function () {
            expect(Typifier.isInfinity(null)).toEqual(false);
        });
        it('can recognize invalid Infinity (NaN)', function () {
            expect(Typifier.isInfinity(NaN)).toEqual(false);
        });
        it('can recognize invalid Infinity (-Infinity)', function () {
            expect(Typifier.isInfinity(-Infinity)).toEqual(false);
        });
    });
    describe('.isNegativeInfinity()', function () {
        it('can recognize -Infinity value', function () {
            [-Infinity].forEach((val) => {
                expect(Typifier.isNegativeInfinity(val), String(val)).toEqual(true);
            });
        });
        it('can recognize invalid -Infinity (number)', function () {
            expect(Typifier.isNegativeInfinity(1)).toEqual(false);
        });
        it('can recognize invalid -Infinity (string)', function () {
            expect(Typifier.isNegativeInfinity('null')).toEqual(false);
        });
        it('can recognize invalid -Infinity (undefined)', function () {
            expect(Typifier.isNegativeInfinity(undefined)).toEqual(false);
        });
        it('can recognize invalid -Infinity (object)', function () {
            expect(Typifier.isNegativeInfinity({})).toEqual(false);
        });
        it('can recognize invalid -Infinity (null)', function () {
            expect(Typifier.isNegativeInfinity(null)).toEqual(false);
        });
        it('can recognize invalid -Infinity (NaN)', function () {
            expect(Typifier.isNegativeInfinity(NaN)).toEqual(false);
        });
        it('can recognize invalid -Infinity (Infinity)', function () {
            expect(Typifier.isNegativeInfinity(Infinity)).toEqual(false);
        });
    });
    describe('.isObject()', function () {
        it('can recognize object value', function () {
            [{}].forEach((val) => {
                expect(Typifier.isObject(val), String(val)).toEqual(true);
            });
        });
        it('can recognize invalid object (number)', function () {
            expect(Typifier.isObject(1)).toEqual(false);
        });
        it('can recognize invalid object (string)', function () {
            expect(Typifier.isObject('null')).toEqual(false);
        });
        it('can recognize invalid object (undefined)', function () {
            expect(Typifier.isObject(undefined)).toEqual(false);
        });
        it('can recognize invalid object (Infinity)', function () {
            expect(Typifier.isObject(Infinity)).toEqual(false);
        });
        it('can recognize invalid object (null)', function () {
            expect(Typifier.isObject(null)).toEqual(false);
        });
        it('can recognize invalid object (NaN)', function () {
            expect(Typifier.isObject(NaN)).toEqual(false);
        });
    });
    describe('.isUndefined()', function () {
        it('can recognize undefined value', function () {
            [undefined].forEach((val) => {
                expect(Typifier.isUndefined(val), String(val)).toEqual(true);
            });
        });
        it('can recognize invalid undefined (number)', function () {
            expect(Typifier.isUndefined(1)).toEqual(false);
        });
        it('can recognize invalid undefined (string)', function () {
            expect(Typifier.isUndefined('null')).toEqual(false);
        });
        it('can recognize invalid undefined (object)', function () {
            expect(Typifier.isUndefined({})).toEqual(false);
        });
        it('can recognize invalid undefined (Infinity)', function () {
            expect(Typifier.isUndefined(Infinity)).toEqual(false);
        });
        it('can recognize invalid undefined (null)', function () {
            expect(Typifier.isUndefined(null)).toEqual(false);
        });
        it('can recognize invalid undefined (NaN)', function () {
            expect(Typifier.isUndefined(NaN)).toEqual(false);
        });
    });
    describe('.isString()', function () {
        it('can recognize string value', function () {
            ['string'].forEach((val) => {
                expect(Typifier.isString(val), String(val)).toEqual(true);
            });
        });
        it('can recognize invalid string (number)', function () {
            expect(Typifier.isString(1)).toEqual(false);
        });
        it('can recognize invalid string (undefined)', function () {
            expect(Typifier.isString(undefined)).toEqual(false);
        });
        it('can recognize invalid string (object)', function () {
            expect(Typifier.isString({})).toEqual(false);
        });
        it('can recognize invalid string (Infinity)', function () {
            expect(Typifier.isString(Infinity)).toEqual(false);
        });
        it('can recognize invalid string (null)', function () {
            expect(Typifier.isString(null)).toEqual(false);
        });
        it('can recognize invalid string (NaN)', function () {
            expect(Typifier.isString(NaN)).toEqual(false);
        });
    });
    describe('.isFunction()', function () {
        it('can recognize anonymous arrow function value', function () {
            [() => {
            }].forEach((val) => {
                expect(Typifier.isFunction(val), String(val)).toEqual(true);
            });
        });
        it('can recognize anonymous function value', function () {
            [function () {
            }].forEach((val) => {
                expect(Typifier.isFunction(val), String(val)).toEqual(true);
            });
        });
        it('can recognize Function value', function () {
            expect(Typifier.isFunction(Function)).toEqual(false);
            expect(Typifier.isFunction(new Function())).toEqual(true);
        });
        it('can recognize anonymous async arrow function value', function () {
            expect(Typifier.isFunction(async () => {
            })).toEqual(true);
            expect(Typifier.isFunction(async function () {
            })).toEqual(true);
        });
        it('can recognize invalid function (number)', function () {
            expect(Typifier.isFunction(1)).toEqual(false);
        });
        it('can recognize invalid function (undefined)', function () {
            expect(Typifier.isFunction(undefined)).toEqual(false);
        });
        it('can recognize invalid function (object)', function () {
            expect(Typifier.isFunction({})).toEqual(false);
        });
        it('can recognize invalid function (Infinity)', function () {
            expect(Typifier.isFunction(Infinity)).toEqual(false);
        });
        it('can recognize invalid function (null)', function () {
            expect(Typifier.isFunction(null)).toEqual(false);
        });
        it('can recognize invalid function (NaN)', function () {
            expect(Typifier.isFunction(NaN)).toEqual(false);
        });
        it('can recognize invalid function (class)', function () {
            class TestClass {
            }

            expect(Typifier.isFunction(TestClass)).toEqual(false);
        });
    });
    describe('.isClass()', function () {
        it('can recognize class values', function () {
            expect(Typifier.isClass(class TestClass {
            })).toEqual(true);
            expect(Typifier.isClass(class {})).toEqual(true);
            expect(Typifier.isClass(class {

            })).toEqual(true);
            expect(Typifier.isClass(Function)).toEqual(true);
        });
        it('can recognize invalid class values (number)', function () {
            expect(Typifier.isClass(1)).toEqual(false);
            expect(Typifier.isClass(() => {
            })).toEqual(false);
            expect(Typifier.isClass(function () {
            })).toEqual(false);
            expect(Typifier.isClass(new Function())).toEqual(false);
            expect(Typifier.isClass(new Date())).toEqual(false);
            expect(Typifier.isClass({})).toEqual(false);
        });
    });
});
//----------------------------------------------------------------------------------------------------

describe('Typifier.getType', function () {
    beforeEach(function () {
    });
    it('can recognize a string value', function () {
        ['1', '1.1', '1.', '.1', '500_000', '500.0_1', '1_5.', '0x111', '0xA0F', '0x0'].forEach((val) => {
            expect(Typifier.getType(val)).toEqual('string');
        });
    });
    it('can recognize a null value', function () {
        expect(Typifier.getType(null)).toEqual('null');
    });
    it('can recognize a number value', function () {
        [1, 1.1, 1., .1, 500_000, 500.0_1, 1_5., 0x111, 0xA0F, 0x0].forEach((val) => {
            expect(Typifier.getType(val)).toEqual('number');
        });
    });
    it('can recognize a number class value', function () {
        [new Number(1), new Number(1.1), new Number(1.), new Number(.1), new Number(500_000), new Number(500.0_1), new Number(1_5.), new Number(0x111), new Number(0xA0F), new Number(0x0)].forEach((val) => {
            expect(Typifier.getType(val)).toEqual('Number');
        });
    });
});

//----------------------------------------------------------------------------------------------------

describe('Typifier.isSet', function () {
    beforeEach(function () {
    });
    // falsy
    it('recognizes a undefined variable', function () {
        let a;
        expect(Typifier.isSet(a)).toEqual(false);
    });
    it('recognizes a variable of null value', function () {
        let a = null;
        expect(Typifier.isSet(a)).toEqual(false);
    });
    it('recognizes a NaN variable', function () {
        let a = NaN;
        expect(Typifier.isSet(a)).toEqual(true);
    });
    // truthy
    it('recognizes a variable of value 0', function () {
        let a = 0;
        expect(Typifier.isSet(a)).toEqual(true);
    });
    it('recognizes a variable of value false', function () {
        let a = false;
        expect(Typifier.isSet(a)).toEqual(true);
    });
    it('recognizes a variable with empty string', function () {
        let a = '';
        expect(Typifier.isSet(a)).toEqual(true);
    });
});

//----------------------------------------------------------------------------------------------------

describe('Typifier extended coverage', function () {
    const pkg = require('../package.json');

    it('getVersion matches package.json version and _version', function () {
        expect(Typifier.getVersion()).toEqual(pkg.version);
        expect(Typifier.getVersion()).toEqual(Typifier._version);
    });

    describe('.isArray()', function () {
        it('recognizes arrays and rejects non-arrays', function () {
            expect(Typifier.isArray([])).toEqual(true);
            expect(Typifier.isArray([1, 2])).toEqual(true);
            expect(Typifier.isArray(new Array())).toEqual(true);
            expect(Typifier.isArray({})).toEqual(false);
            expect(Typifier.isArray('[]')).toEqual(false);
            expect(Typifier.isArray(null)).toEqual(false);
            expect(Typifier.isArray(undefined)).toEqual(false);
            expect(Typifier.isArray(123)).toEqual(false);
        });
    });

    describe('.isObject() extended', function () {
        it('recognizes plain objects and rejects arrays, built-ins, class instances, and null-proto objects', function () {
            class SampleClass {}
            expect(Typifier.isObject({})).toEqual(true);
            expect(Typifier.isObject({ a: 1 })).toEqual(true);
            expect(Typifier.isObject([])).toEqual(false);
            expect(Typifier.isObject(null)).toEqual(false);
            expect(Typifier.isObject(new Date())).toEqual(false);
            expect(Typifier.isObject(/a/)).toEqual(false);
            expect(Typifier.isObject(new SampleClass())).toEqual(false);
            expect(Typifier.isObject(Object.create(null))).toEqual(false);
        });
    });

    describe('.isString() and .isStringClass()', function () {
        it('distinguishes primitive strings from String instances', function () {
            expect(Typifier.isString('')).toEqual(true);
            expect(Typifier.isString('abc')).toEqual(true);
            expect(Typifier.isString(new String('abc'))).toEqual(false);
            expect(Typifier.isString(123)).toEqual(false);
            expect(Typifier.isString(null)).toEqual(false);
            expect(Typifier.isString(undefined)).toEqual(false);

            expect(Typifier.isStringClass(new String('abc'))).toEqual(true);
            expect(Typifier.isStringClass('abc')).toEqual(false);
            expect(Typifier.isStringClass(123)).toEqual(false);
            expect(Typifier.isStringClass(null)).toEqual(false);
            expect(Typifier.isStringClass(undefined)).toEqual(false);
        });
    });

    describe('.isNumber(), .isNumberClass(), and .isNumberString() extended', function () {
        it('handles 0, -0, negative numbers, -Infinity, new Number(NaN), and new String("123")', function () {
            expect(Typifier.isNumber(0)).toEqual(true);
            expect(Typifier.isNumber(-0)).toEqual(true);
            expect(Typifier.isNumber(-42.5)).toEqual(true);
            expect(Typifier.isNumber(-Infinity)).toEqual(false);
            expect(Typifier.isNumberClass(new Number(NaN))).toEqual(true);
            expect(Typifier.isNumberClass(new Number(-Infinity))).toEqual(true);
            expect(Typifier.isNumberString(new String('123'))).toEqual(true);
        });
    });

    describe('.isDate()', function () {
        it('recognizes Date instances and rejects non-Date values', function () {
            expect(Typifier.isDate(new Date())).toEqual(true);
            expect(Typifier.isDate(new Date(0))).toEqual(true);
            expect(Typifier.isDate(Date())).toEqual(false);
            expect(Typifier.isDate(123)).toEqual(false);
            expect(Typifier.isDate('2024-01-01')).toEqual(false);
            expect(Typifier.isDate({})).toEqual(false);
        });
    });

    describe('.isRegExp()', function () {
        it('recognizes RegExp instances and rejects non-RegExp values', function () {
            expect(Typifier.isRegExp(/abc/g)).toEqual(true);
            expect(Typifier.isRegExp(new RegExp('abc'))).toEqual(true);
            expect(Typifier.isRegExp('/abc/g')).toEqual(false);
            expect(Typifier.isRegExp({})).toEqual(false);
            expect(Typifier.isRegExp(null)).toEqual(false);
        });
    });

    describe('.isBoolean() and .isBooleanClass()', function () {
        it('distinguishes primitive booleans from Boolean instances', function () {
            expect(Typifier.isBoolean(true)).toEqual(true);
            expect(Typifier.isBoolean(false)).toEqual(true);
            expect(Typifier.isBoolean(0)).toEqual(false);
            expect(Typifier.isBoolean(1)).toEqual(false);
            expect(Typifier.isBoolean('true')).toEqual(false);
            expect(Typifier.isBoolean(null)).toEqual(false);
            expect(Typifier.isBoolean(undefined)).toEqual(false);
            expect(Typifier.isBoolean({})).toEqual(false);

            expect(Typifier.isBooleanClass(new Boolean(true))).toEqual(true);
            expect(Typifier.isBooleanClass(new Boolean(false))).toEqual(true);
            expect(Typifier.isBooleanClass(true)).toEqual(false);
            expect(Typifier.isBooleanClass(false)).toEqual(false);
            expect(Typifier.isBooleanClass('true')).toEqual(false);

            expect(Typifier.isBoolean(new Boolean(true))).toEqual(false);
            expect(Typifier.isBoolean(new Boolean(false))).toEqual(false);
            expect(Typifier.getType(new Boolean(true))).toEqual('Boolean');
            expect(Typifier.is('Boolean', new Boolean(true))).toEqual(true);
        });
    });

    describe('.isFunction() and .isClass() named/native edge cases', function () {
        it('matches current behavior for named functions and Math.max', function () {
            function namedFn() {}
            expect(Typifier.isClass(namedFn)).toEqual(true);
            expect(Typifier.isFunction(namedFn)).toEqual(false);
            expect(Typifier.isFunction(Math.max)).toEqual(true);
        });
    });

    describe('.is() and .getType() complete matrix', function () {
        it('identifies all built-in types and custom/modern JS values', function () {
            class MyCustomClass {}
            const cases = [
                ['Array', [1, 2, 3]],
                ['Object', { a: 1 }],
                ['string', 'hi'],
                ['String', new String('hi')],
                ['number', 42],
                ['Number', new Number(42)],
                ['Date', new Date()],
                ['RegExp', /abc/],
                ['NaN', NaN],
                ['Infinity', Infinity],
                ['-Infinity', -Infinity],
                ['undefined', undefined],
                ['null', null],
                ['boolean', true],
                ['boolean', false],
                ['function', () => {}],
                ['class', MyCustomClass],
                ['MyCustomClass', new MyCustomClass()],
            ];
            for (const [expected, value] of cases) {
                expect(Typifier.getType(value)).toEqual(expected);
                expect(Typifier.is(expected, value)).toEqual(true);
            }
            expect(Typifier.is('String', 'hi')).toEqual(false);
            expect(Typifier.is('Number', 42)).toEqual(false);
            expect(Typifier.is('Array', {})).toEqual(false);
            expect(Typifier.is('undefined', null)).toEqual(false);

            expect(Typifier.getType(new Map())).toEqual('Map');
            expect(Typifier.getType(new Set())).toEqual('Set');
            expect(Typifier.getType(Symbol('x'))).toEqual('Symbol');
            expect(Typifier.getType(BigInt(10))).toEqual('BigInt');
            expect(Typifier.getType(Object.create(null))).toEqual('Object');
        });
    });

    describe('.isSet() extended', function () {
        it('treats objects and arrays as set', function () {
            expect(Typifier.isSet({})).toEqual(true);
            expect(Typifier.isSet([])).toEqual(true);
        });
    });
});

//----------------------------------------------------------------------------------------------------