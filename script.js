const map = document.getElementById('map');
const you = document.getElementById('reciever');

let dragging = false;

document.addEventListener('pointerdown', (event) => {
    dragging = true;
    you.setPointerCapture(event.pointerId);
})

