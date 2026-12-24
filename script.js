const map = document.getElementById('map');
const you = document.getElementById('receiver');

let dragging = false;

document.addEventListener('pointerdown', (event) => {
    dragging = true;
    you.setPointerCapture(event.pointerId);
})

document.addEventListener('pointermove', (event) => {
    if (dragging) {
        let point = map.createSVGPoint();

        point.x = event.clientX;
        point.y = event.clientY;

        let position = point.matrixTransform(
            map.getScreenCTM().inverse()
        );
        you.setAttribute("cx", position.x);
        you.setAttribute("cy", position.y);
    }
})

document.addEventListener('pointerup', (event) => {
    dragging = false;
})

