export class Ground {
  constructor(
    public x: number,
    public y: number,
    public width: number,
    public height: number,
    public color: string = "#444"
  ) {}

  draw(ctx: CanvasRenderingContext2D) {
    ctx.fillStyle = this.color;
    ctx.fillRect(this.x, this.y, this.width, this.height);
  }
}
