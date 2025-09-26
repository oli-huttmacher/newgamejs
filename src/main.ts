//canvass globales
const canvas = document.getElementById("canva") as HTMLCanvasElement;
const ctx = canvas.getContext("2d") as CanvasRenderingContext2D;
console.dir(canvas?.constructor.name);
//test la variable
console.log(typeof canvas );
console.dir(canvas);
console.log(Object.keys(canvas));
console.log(Object.getOwnPropertyNames(canvas));


//canvas propriétes
canvas.width = 800;
canvas.height = 400; 
console.log(Object.keys(canvas));
console.log(Object.getOwnPropertyNames(canvas));
if (ctx) {
  // Fond noir
  ctx.fillStyle = "black";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Carré rouge
  ctx.fillStyle = "red";
  ctx.fillRect(100, 100, 50, 50);
}




function debugValue(value: any, label: string = "Value") {
  console.log(`\n--- ${label} ---`);
  console.log("➡️ Valeur :", value);
  console.log("➡️ typeof :", typeof value);
  console.log("➡️ constructeur :", value?.constructor?.name);
  console.dir(value);
}
debugValue(canvas,"canvas");