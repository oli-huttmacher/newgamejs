export class Player {
  constructor(
    public x: number,
    public y: number,
    public size: number,
    public color: string,
    public velocityX: number = 0,
    public speed: number = 200
  ) {}

  update(dt: number, canvasWidth: number) {
    this.x += this.velocityX * dt;

    // Empêcher de sortir de l'écran
    if (this.x < 0) this.x = 0;
    if (this.x + this.size > canvasWidth) this.x = canvasWidth - this.size;
  }

  draw(ctx: CanvasRenderingContext2D) {
    ctx.fillStyle = this.color;
    ctx.fillRect(this.x, this.y, this.size, this.size);
  }
}
