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
    }
});

document.addEventListener('pointerup', (event) => {
    dragging = false;
});

document.addEventListener('pointercancel', (event) => {
    dragging = false;
});
