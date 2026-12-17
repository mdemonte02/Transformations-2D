function identity() {
    return [
        [1, 0, 0],
        [0, 1, 0],
        [0, 0, 1]
    ];
}

// Multiplication de deux matrices 3 x 3
function multiplyMatrices(a, b) {
    const result = Array.from({ length: 3 }, () => [0, 0, 0]);

    for (let i = 0; i < 3; i++) {
        for (let j = 0; j < 3; j++) {
            for (let k = 0; k < 3; k++) {
                result[i][j] += a[i][k] * b[k][j];
            }
        }
    }

    return result;
}

// Multiplication d'une matrice par un vecteur-colonne
function multiplyVector(matrix, vector) {
    return matrix.map(row =>
        row.reduce((sum, value, i) => sum + value * vector[i], 0)
    );
}

// Transformation des points en coordonnées homogènes
function transformPolygon(points, matrix) {
    return points.map(([x, y]) => {
        const [newX, newY] = multiplyVector(matrix, [x, y, 1]);
        return [newX, newY];
    });
}

// Changement d'échelle horizontal
function scaleX(k) {
    return [[k, 0, 0], [0, 1, 0], [0, 0, 1]];
}

// Changement d'échelle vertical
function scaleY(k) {
    return [[1, 0, 0], [0, k, 0], [0, 0, 1]];
}

// Translation selon le vecteur (a, b)
function translation(a, b) {
    return [[1, 0, a], [0, 1, b], [0, 0, 1]];
}

// Symétries par rapport aux axes
function symmetryX() {
    return [[1, 0, 0], [0, -1, 0], [0, 0, 1]];
}

function symmetryY() {
    return [[-1, 0, 0], [0, 1, 0], [0, 0, 1]];
}

// Rotations antihoraires autour de l'origine
function rotation90() {
    return [[0, -1, 0], [1, 0, 0], [0, 0, 1]];
}

function rotation180() {
    return [[-1, 0, 0], [0, -1, 0], [0, 0, 1]];
}

function rotation270() {
    return [[0, 1, 0], [-1, 0, 0], [0, 0, 1]];
}

// Homothétie centrée à l'origine
function homothety(k) {
    return [[k, 0, 0], [0, k, 0], [0, 0, 1]];
}

// Export des fonctions pour les tests avec Node.js
if (typeof module !== "undefined") {
    module.exports = {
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
    };
}
