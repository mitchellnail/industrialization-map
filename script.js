const canvas = document.getElementById('mapCanvas');
const ctx = canvas.getContext('2d');
const stageLabel = document.getElementById('stageLabel');
let stage = 0;
let elements = [];

function drawMap() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  elements.forEach(el => {
    const img = new Image();
    img.src = `assets/${el.type}.png`;
    img.onload = () => ctx.drawImage(img, el.x, el.y, 50, 50);
  });
}

function advanceStage() {
  stage++;
  stageLabel.textContent = `Stage: ${stage}`;
  drawMap();
}

function saveReflection() {
  const text = document.getElementById('reflectionBox').value;
  localStorage.setItem(`reflection_stage_${stage}`, text);
  alert("Reflection saved!");
}

// Drag-and-drop logic
let draggedType = null;

document.querySelectorAll('.draggable').forEach(icon => {
  icon.addEventListener('dragstart', e => {
    draggedType = e.target.dataset.type;
  });
});

canvas.addEventListener('dragover', e => e.preventDefault());

canvas.addEventListener('drop', e => {
  const rect = canvas.getBoundingClientRect();
  const x = e.clientX - rect.left - 25;
  const y = e.clientY - rect.top - 25;
  if (draggedType) {
    elements.push({ type: draggedType, x, y });
    drawMap();
  }
});