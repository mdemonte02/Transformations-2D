const pointsInput = document.getElementById("points");
const transformation = document.getElementById("transformation");
const factor = document.getElementById("factor");
const vector = document.getElementById("vector");
const message = document.getElementById("message");
const historyList = document.getElementById("history");
const matrixDisplay = document.getElementById("matrix");

let original = [[1, 1], [3, 1], [2, 3]];
let composedMatrix = identity();
let history = [];

// Lecture et validation des coordonnées
function readPoints() {
    const lines = pointsInput.value
        .trim()
        .split(/\n/)
        .filter(line => line.trim() !== "");

    const points = lines.map(line => {
        const values = line.trim().split(/\s+/).map(Number);

        if (values.length !== 2 ||
            !values.every(Number.isFinite)) {
            throw new Error("Chaque ligne doit contenir deux nombres.");
        }

        return values;
    });

    if (points.length < 3) {
        throw new Error("Le polygone doit contenir au moins trois points.");
    }

    return points;
}

function readNumber(id) {
    const value = document.getElementById(id).value;
    const number = Number(value);

    if (value.trim() === "" || !Number.isFinite(number)) {
        throw new Error("Paramètre invalide.");
    }

    return number;
}

// Récupération de la matrice sélectionnée
function getTransformation() {
    switch (transformation.value) {
        case "scaleX":
            return scaleX(readNumber("k"));

        case "scaleY":
            return scaleY(readNumber("k"));

        case "translation":
            return translation(readNumber("a"), readNumber("b"));

        case "symmetryX":
            return symmetryX();

        case "symmetryY":
            return symmetryY();

        case "rotation90":
            return rotation90();

        case "rotation180":
            return rotation180();

        case "rotation270":
            return rotation270();

        case "homothety":
            return homothety(readNumber("k"));
    }
}

function updateParameters() {
    const type = transformation.value;

    factor.hidden = !["scaleX", "scaleY", "homothety"].includes(type);
    vector.hidden = type !== "translation";
}

function transformationName() {
    let name = transformation.selectedOptions[0].textContent;

    if (["scaleX", "scaleY", "homothety"].includes(transformation.value)) {
        name += ` (k = ${readNumber("k")})`;
    }

    if (transformation.value === "translation") {
        name += ` (${readNumber("a")}, ${readNumber("b")})`;
    }

    return name;
}

// Actualisation du repère, de la matrice et de l'historique
function update() {
    const transformed = transformPolygon(original, composedMatrix);

    drawScene(original, transformed);

    matrixDisplay.replaceChildren();

    composedMatrix.flat().forEach(value => {
        const cell = document.createElement("span");
        cell.textContent = Number(value.toPrecision(6));
        matrixDisplay.appendChild(cell);
    });

    historyList.replaceChildren();

    history.forEach(name => {
        const item = document.createElement("li");
        item.textContent = name;
        historyList.appendChild(item);
    });
}

// Retour au polygone original avec la matrice identité
function reset() {
    composedMatrix = identity();
    history = [];
    message.textContent = "";
    update();
}

document.getElementById("create").addEventListener("click", () => {
    try {
        original = readPoints();
        reset();
    } catch (error) {
        message.textContent = error.message;
    }
});

document.getElementById("apply").addEventListener("click", () => {
    try {
        const matrix = getTransformation();
        const name = transformationName();

        // Composition dans l'ordre T2 x T1
        const next = multiplyMatrices(matrix, composedMatrix);
        const points = transformPolygon(original, next);

        if (!next.flat().every(Number.isFinite) ||
            !points.flat().every(Number.isFinite)) {
            throw new Error("Les valeurs obtenues sont trop grandes.");
        }

        composedMatrix = next;
        history.push(name);
        message.textContent = "";
        update();

    } catch (error) {
        message.textContent = error.message;
    }
});

document.getElementById("reset").addEventListener("click", reset);

transformation.addEventListener("change", updateParameters);

updateParameters();
update();
