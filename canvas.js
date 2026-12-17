const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

function drawScene(original, transformed) {
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;

    let maximum = 5;

    // Adaptation de l'échelle aux coordonnées des polygones
    for (const [x, y] of [...original, ...transformed]) {
        maximum = Math.max(maximum, Math.abs(x), Math.abs(y));
    }

    const scale = (centerX - 40) / maximum;
    const rawStep = maximum / 5;
    const power = Math.pow(10, Math.floor(Math.log10(rawStep)));
    const ratio = rawStep / power;

    const step = (ratio <= 1 ? 1 :
                  ratio <= 2 ? 2 :
                  ratio <= 5 ? 5 : 10) * power;

    // Conversion des coordonnées mathématiques en pixels
    const screenX = x => centerX + x * scale;
    const screenY = y => centerY - y * scale;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "white";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    const limit = Math.floor(centerX / (step * scale));

    ctx.font = "11px Arial";
    ctx.textAlign = "center";

    // Dessin de la grille et des graduations
    for (let i = -limit; i <= limit; i++) {
        const value = i * step;
        const x = screenX(value);
        const y = screenY(value);

        ctx.strokeStyle = "#e5e7eb";
        ctx.lineWidth = 1;

        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        ctx.stroke();

        if (i !== 0) {
            ctx.fillStyle = "#666";
            const label = Number(value.toPrecision(6));
            ctx.fillText(label, x, centerY + 15);
            ctx.fillText(label, centerX - 18, y + 4);
        }
    }

    // Dessin des axes du repère
    ctx.strokeStyle = "#555";
    ctx.lineWidth = 1.5;

    ctx.beginPath();
    ctx.moveTo(0, centerY);
    ctx.lineTo(canvas.width, centerY);
    ctx.moveTo(centerX, 0);
    ctx.lineTo(centerX, canvas.height);
    ctx.stroke();

    ctx.fillStyle = "#333";
    ctx.fillText("x", canvas.width - 12, centerY - 10);
    ctx.fillText("y", centerX + 12, 15);
    ctx.fillText("0", centerX - 10, centerY + 15);

    drawPolygon(original, "#2563eb", screenX, screenY, true);
    drawPolygon(transformed, "#d97706", screenX, screenY, false);
}

function drawPolygon(points, color, screenX, screenY, dashed) {
    if (points.length === 0) {
        return;
    }

    ctx.beginPath();

    // Liaison des sommets dans leur ordre de saisie
    points.forEach(([x, y], i) => {
        if (i === 0) {
            ctx.moveTo(screenX(x), screenY(y));
        } else {
            ctx.lineTo(screenX(x), screenY(y));
        }
    });

    ctx.closePath();

    ctx.fillStyle = color + "20";
    ctx.fill();

    ctx.strokeStyle = color;
    ctx.lineWidth = 2.5;
    ctx.setLineDash(dashed ? [6, 4] : []);
    ctx.stroke();
    ctx.setLineDash([]);

    // Affichage des sommets et de leurs noms
    points.forEach(([x, y], i) => {
        const px = screenX(x);
        const py = screenY(y);

        ctx.beginPath();
        ctx.arc(px, py, 4, 0, Math.PI * 2);
        ctx.fillStyle = color;
        ctx.fill();

        ctx.font = "12px Arial";
        ctx.fillText(
            `${dashed ? "P" : "P'"}${i + 1}`,
            px,
            py - (dashed ? 10 : 24)
        );
    });
}
