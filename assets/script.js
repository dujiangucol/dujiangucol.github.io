const canvas = document.getElementById("signalCanvas");
const ctx = canvas.getContext("2d");

function resize() {
  const rect = canvas.parentElement.getBoundingClientRect();
  canvas.width = Math.floor(rect.width * window.devicePixelRatio);
  canvas.height = Math.floor(rect.height * window.devicePixelRatio);
  canvas.style.width = `${rect.width}px`;
  canvas.style.height = `${rect.height}px`;
  ctx.setTransform(window.devicePixelRatio, 0, 0, window.devicePixelRatio, 0, 0);
}

function draw() {
  const width = canvas.clientWidth;
  const height = canvas.clientHeight;
  ctx.clearRect(0, 0, width, height);

  const columns = 9;
  const rows = 5;
  const points = [];

  for (let x = 0; x < columns; x += 1) {
    for (let y = 0; y < rows; y += 1) {
      const px = (width * (x + 0.4)) / columns;
      const py = (height * (y + 0.8)) / (rows + 1);
      points.push({ x: px, y: py });
    }
  }

  ctx.lineWidth = 1;
  points.forEach((point, index) => {
    const next = points[index + 1];
    const below = points[index + columns];
    [next, below].forEach((target) => {
      if (!target) return;
      ctx.strokeStyle = "rgba(88, 117, 107, 0.12)";
      ctx.beginPath();
      ctx.moveTo(point.x, point.y);
      ctx.lineTo(target.x, target.y);
      ctx.stroke();
    });
  });

  points.forEach((point, index) => {
    const isAccent = index % 7 === 0;
    ctx.fillStyle = isAccent ? "rgba(109, 143, 179, 0.34)" : "rgba(138, 167, 154, 0.24)";
    ctx.beginPath();
    ctx.arc(point.x, point.y, isAccent ? 3.2 : 2.1, 0, Math.PI * 2);
    ctx.fill();
  });
}

window.addEventListener("resize", () => {
  resize();
  draw();
});

resize();
draw();
