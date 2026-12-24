const map = document.getElementById('map');
const you = document.getElementById('receiver');
let dragging = false;

you.addEventListener('pointerdown', (event) => {
    dragging = true;
    you.setPointerCapture(event.pointerId);
});

document.addEventListener('pointermove', (event) => {
    if (dragging) {
        let point = map.createSVGPoint();

        point.x = event.clientX;
        point.y = event.clientY;

        let position = point.matrixTransform(
            map.getScreenCTM().inverse()
        );
        let x = Math.max(8, Math.min(592, position.x));
        let y = Math.max(8, Math.min(392, position.y));

        you.setAttribute("cx", x);
        you.setAttribute("cy", y);
        you.setAttribute("cx", x);
        you.setAttribute("cy", y);

        updateDistances();
    }
});

document.addEventListener('pointerup', (event) => {
    dragging = false;
});

document.addEventListener('pointercancel', (event) => {
    dragging = false;
});

function updateDistances() {
    let x = Number(you.getAttribute("cx"));
    let y = Number(you.getAttribute("cy"));

    let d1 = Math.hypot(x - 100, y - 80);
    let d2 = Math.hypot(x - 500, y - 80);
    let d3 = Math.hypot(x - 300, y - 340);

    document.getElementById("range1").setAttribute("r", d1);
    document.getElementById("range2").setAttribute("r", d2);
    document.getElementById("range3").setAttribute("r", d3);

    document.getElementById("distance1").textContent = (d1 / 10).toFixed(1) + " km";
document.getElementById("distance2").textContent = (d2 / 10).toFixed(1) + " km";
document.getElementById("distance3").textContent = (d3 / 10).toFixed(1) + " km";
}

updateDistances();

function setSatellites(count) {
    for (let i = 1; i <= 3; i++) {
        document.getElementById("range" + i).style.display =
            i <= count ? "" : "none";

        document.getElementById("distance" + i)
            .parentElement.style.opacity =
            i <= count ? "1" : "0.3";
    }

    let explanations = [
        "You could be anywhere along this circle.",
        "There are usually two possible locations.",
        "Your location has been determined!"
    ];

    document.getElementById("explanation").textContent =
        explanations[count - 1];
}

setSatellites(3);