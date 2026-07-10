import { Vehicle } from './vehicle.js';
import { setupInput, selection } from './input.js';
 
const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');
 
function resize() { canvas.width = window.innerWidth; canvas.height = window.innerHeight; }
resize();
window.addEventListener('resize', resize);
 
const NUM_SOLDIERS = 9;
 
const soldiers = [];
for (let i = 0; i < NUM_SOLDIERS; i++) {
  soldiers.push(new Vehicle(
    100 + Math.random() * (canvas.width - 200),
    100 + Math.random() * (canvas.height - 200)
  ));
}
 
setupInput(canvas, soldiers);
 
function loop() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
 
  for (const s of soldiers) s.update(soldiers, canvas);
  for (const s of soldiers) s.draw(ctx);
 
  if (selection.isDragging) {
    const x = Math.min(selection.dragStart.x, selection.dragCurrent.x);
    const y = Math.min(selection.dragStart.y, selection.dragCurrent.y);
    const w = Math.abs(selection.dragCurrent.x - selection.dragStart.x);
    const h = Math.abs(selection.dragCurrent.y - selection.dragStart.y);
    ctx.strokeStyle = 'white';
    ctx.strokeRect(x, y, w, h);
  }
 
  requestAnimationFrame(loop);
}
loop();
