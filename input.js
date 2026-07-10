import { Vector } from './vector.js';
 
// Raio da barreira invisível ao redor do ponto clicado: os soldados
// selecionados são atraídos ao centro, mas não conseguem entrar nele
const COMMAND_RADIUS = 45;
 
// Estado do arrasto de seleção, exportado pra main.js poder desenhar
// o retângulo enquanto o usuário arrasta o mouse
export const selection = {
  dragStart: null,
  dragCurrent: null,
  isDragging: false,
};
 
function getMousePos(e, canvas) {
  const rect = canvas.getBoundingClientRect();
  return new Vector(e.clientX - rect.left, e.clientY - rect.top);
}
 
function commandMove(selected, point) {
  selected.forEach(s => {
    s.target = point;
    s.boundary = { center: point, radius: COMMAND_RADIUS };
  });
}
 
export function setupInput(canvas, soldiers) {
  canvas.addEventListener('contextmenu', e => e.preventDefault());
 
  canvas.addEventListener('mousedown', e => {
    const pos = getMousePos(e, canvas);
    if (e.button === 0) {
      selection.dragStart = pos;
      selection.dragCurrent = pos;
      selection.isDragging = true;
    } else if (e.button === 2) {
      const selected = soldiers.filter(s => s.selected);
      if (selected.length > 0) commandMove(selected, pos);
    }
  });
 
  window.addEventListener('mousemove', e => {
    if (selection.isDragging) selection.dragCurrent = getMousePos(e, canvas);
  });
 
  window.addEventListener('mouseup', e => {
    if (e.button !== 0 || !selection.isDragging) return;
    selection.isDragging = false;
    const end = getMousePos(e, canvas);
    const x1 = Math.min(selection.dragStart.x, end.x), x2 = Math.max(selection.dragStart.x, end.x);
    const y1 = Math.min(selection.dragStart.y, end.y), y2 = Math.max(selection.dragStart.y, end.y);
    const dragDist = Vector.dist(selection.dragStart, end);
 
    if (!e.shiftKey) soldiers.forEach(s => s.selected = false);
 
    if (dragDist < 4) {
      let closest = null, closestDist = 18;
      for (const s of soldiers) {
        const d = Vector.dist(s.position, end);
        if (d < closestDist) { closestDist = d; closest = s; }
      }
      if (closest) closest.selected = true;
    } else {
      for (const s of soldiers) {
        if (s.position.x >= x1 && s.position.x <= x2 && s.position.y >= y1 && s.position.y <= y2) {
          s.selected = true;
        }
      }
    }
    selection.dragStart = null;
    selection.dragCurrent = null;
  });
}