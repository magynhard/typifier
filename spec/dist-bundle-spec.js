import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';
import { describe, it, expect } from 'vitest';

const require = createRequire(import.meta.url);
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const pkg = require('../package.json');

const distDir = path.resolve(__dirname, '../dist');
const luckyCaseCode = fs.readFileSync(
    path.resolve(__dirname, '../node_modules/lucky-case/dist/lucky-case.js'),
    'utf8'
);

const allBundles = [
    'typifier.js',
    'typifier.min.js',
    'typifier.bundle.js',
    'typifier.bundle.min.js',
];

function loadInContext(filename, preloadLuckyCase) {
    const code = fs.readFileSync(path.join(distDir, filename), 'utf8');
    const context = vm.createContext({});
    if (preloadLuckyCase) {
        vm.runInContext(luckyCaseCode, context, { filename: 'lucky-case.js' });
    }
    vm.runInContext(code, context, { filename });
    return { code, context };
}

describe('dist bundles', function () {
    for (const bundle of allBundles) {
        it(`${bundle} has release banner and no module/doc markers or CommonJS calls`, function () {
            const code = fs.readFileSync(path.join(distDir, bundle), 'utf8');
            expect(code.startsWith('/**')).toEqual(true);
            expect(code).toContain('typifier');
            expect(code).toContain(`@version ${pkg.version}`);
            expect(code).not.toContain('//<!-- MODULE -->//');
            expect(code).not.toContain('//<!-- DOC -->//');
            expect(code).not.toContain('module.exports');
            expect(code).not.toContain('require(');
        });
    }

    for (const bundle of ['typifier.js', 'typifier.min.js']) {
        it(`${bundle} works with preloaded LuckyCase`, function () {
            const { context } = loadInContext(bundle, true);
            const run = (expr) => vm.runInContext(expr, context);

            expect(run('Typifier.getVersion()')).toEqual(pkg.version);
            expect(run('Typifier.isArray([1, 2, 3])')).toEqual(true);
            expect(run('Typifier.isObject({ a: 1 })')).toEqual(true);
            expect(run('Typifier.isString("abc")')).toEqual(true);
            expect(run('Typifier.isNumber(42)')).toEqual(true);
            expect(run('Typifier.isNumberString("0x10")')).toEqual(true);
            expect(run('Typifier.isNegativeInfinity(-Infinity)')).toEqual(true);
            expect(run('Typifier.isBoolean(true)')).toEqual(true);
            expect(run('Typifier.isBoolean(new Boolean(true))')).toEqual(false);
            expect(run('Typifier.isBooleanClass(new Boolean(true))')).toEqual(true);
            expect(run('Typifier.getType(new Boolean(true))')).toEqual('Boolean');
            expect(run('Typifier.isSet(0)')).toEqual(true);
            expect(run('Typifier.isSet(null)')).toEqual(false);
            expect(run('class MyCustom {} Typifier.getType(new MyCustom())')).toEqual('MyCustom');
        });
    }

    for (const bundle of ['typifier.bundle.js', 'typifier.bundle.min.js']) {
        it(`${bundle} works standalone without preloaded LuckyCase`, function () {
            const { context } = loadInContext(bundle, false);
            const run = (expr) => vm.runInContext(expr, context);

            expect(run('Typifier.getVersion()')).toEqual(pkg.version);
            expect(run('Typifier.isArray([1, 2, 3])')).toEqual(true);
            expect(run('Typifier.isObject({ a: 1 })')).toEqual(true);
            expect(run('Typifier.isString("abc")')).toEqual(true);
            expect(run('Typifier.isNumber(42)')).toEqual(true);
            expect(run('Typifier.isNumberString("0x10")')).toEqual(true);
            expect(run('Typifier.isNegativeInfinity(-Infinity)')).toEqual(true);
            expect(run('Typifier.isBoolean(true)')).toEqual(true);
            expect(run('Typifier.isBoolean(new Boolean(true))')).toEqual(false);
            expect(run('Typifier.isBooleanClass(new Boolean(true))')).toEqual(true);
            expect(run('Typifier.getType(new Boolean(true))')).toEqual('Boolean');
            expect(run('Typifier.isSet(0)')).toEqual(true);
            expect(run('Typifier.isSet(undefined)')).toEqual(false);
            expect(run('class MyCustom {} Typifier.getType(new MyCustom())')).toEqual('MyCustom');
            expect(run('Typifier.is("Array", [1])')).toEqual(true);
        });
    }
});
