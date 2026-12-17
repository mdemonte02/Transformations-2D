const assert = require("node:assert/strict");

const {
    identity,
    multiplyMatrices,
    multiplyVector,
    transformPolygon,
    scaleX,
    scaleY,
    translation,
    symmetryX,
    symmetryY,
    rotation90,
    rotation180,
    rotation270,
    homothety
} = require("./matrix.js");

const point = [[2, 3]];

const tests = [
    ["Identité", () =>
        assert.deepEqual(transformPolygon(point, identity()), [[2, 3]])],

    ["Échelle horizontale", () =>
        assert.deepEqual(transformPolygon(point, scaleX(2)), [[4, 3]])],

    ["Échelle verticale", () =>
        assert.deepEqual(transformPolygon(point, scaleY(2)), [[2, 6]])],

    ["Translation", () =>
        assert.deepEqual(transformPolygon(point, translation(1, -2)), [[3, 1]])],

    ["Symétrie X", () =>
        assert.deepEqual(transformPolygon(point, symmetryX()), [[2, -3]])],

    ["Symétrie Y", () =>
        assert.deepEqual(transformPolygon(point, symmetryY()), [[-2, 3]])],

    ["Rotation 90", () =>
        assert.deepEqual(transformPolygon(point, rotation90()), [[-3, 2]])],

    ["Rotation 180", () =>
        assert.deepEqual(transformPolygon(point, rotation180()), [[-2, -3]])],

    ["Rotation 270", () =>
        assert.deepEqual(transformPolygon(point, rotation270()), [[3, -2]])],

    ["Homothétie", () =>
        assert.deepEqual(transformPolygon(point, homothety(2)), [[4, 6]])],

    ["Composition translation puis rotation", () => {
        const matrix = multiplyMatrices(rotation90(), translation(1, 2));
        assert.deepEqual(transformPolygon(point, matrix), [[-5, 3]]);
    }],

    ["Composition rotation puis translation", () => {
        const matrix = multiplyMatrices(translation(1, 2), rotation90());
        assert.deepEqual(transformPolygon(point, matrix), [[-2, 4]]);
    }],

    ["Rotation complète", () => {
        let matrix = identity();

        for (let i = 0; i < 4; i++) {
            matrix = multiplyMatrices(rotation90(), matrix);
        }

        assert.deepEqual(matrix, identity());
    }],

    ["Multiplication matrice-vecteur", () =>
        assert.deepEqual(
            multiplyVector(translation(2, 1), [1, 2, 1]),
            [3, 3, 1]
        )]
];

let passed = 0;

for (const [name, test] of tests) {
    try {
        test();
        console.log(`${name} : OK`);
        passed++;
    } catch (error) {
        console.log(`${name} : ECHEC`);
        console.log(error.message);
    }
}

console.log(`\n${passed}/${tests.length} tests réussis.`);

if (passed !== tests.length) {
    process.exitCode = 1;
}
