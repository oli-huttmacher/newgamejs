import { Player } from "./entities/player";
import { Ground } from "./entities/ground";

// 🎮 CANVAS
const canvas = document.getElementById("canva") as HTMLCanvasElement;
const ctx = canvas.getContext("2d") as CanvasRenderingContext2D;

// OBJETS DU JEU
let player: Player;
let ground: Ground;

// ----------------------------------------------------
// LOAD (comme Start)
function loadGame(): void {
  player = new Player(0, canvas.height / 2 - 25, 50, "red");
  ground = new Ground(0, canvas.height - 40, canvas.width, 40, "#444");
  console.log("🎮 Jeu initialisé");
}

// UPDATE (logique du jeu)
function update(dt: number): void {
  player.update(dt, canvas.width);
}

// DRAW (affichage du jeu)
function draw(): void {
  // Effacer l’écran
  ctx.fillStyle = "black";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Dessiner le sol
  ground.draw(ctx);

  // Dessiner le joueur
  player.draw(ctx);
}

// INPUTS
document.addEventListener("keydown", (e: KeyboardEvent) => {
  if (e.key === "ArrowRight") player.velocityX = player.speed;
  if (e.key === "ArrowLeft") player.velocityX = -player.speed;
});
document.addEventListener("keyup", (e: KeyboardEvent) => {
  if (e.key === "ArrowRight" || e.key === "ArrowLeft") player.velocityX = 0;
});

// GAME LOOP
let lastTime = 0;
function gameLoop(ts: number): void {
  const dt = (ts - lastTime) / 1000;
  lastTime = ts;

  update(dt);
  draw();

  requestAnimationFrame(gameLoop);
}

// START
loadGame();
requestAnimationFrame(gameLoop);
