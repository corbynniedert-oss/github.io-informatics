let palette = [
  "#002e2c",
  "#035e7b",
  "#eff1c5",
  "#e3e7af",
  "#a2a77f"
];

let canvasSize = 400;
let tileResolution = 100;
let noiseScale = 0.02;

function setup() {
  let canvas = createCanvas(canvasSize, canvasSize);
  canvas.parent("pixel-art");

  let tileSize = width / tileResolution;

  rectMode(CENTER);
  noStroke();
  noLoop();

  for (let x = tileSize / 2; x < width; x += tileSize) {
    for (let y = tileSize / 2; y < height; y += tileSize) {
      let hueNoise = floor(
        map(noise(x * noiseScale, y * noiseScale), 0, 1, 0, palette.length)
      );

      hueNoise = constrain(hueNoise, 0, palette.length - 1);

      fill(palette[hueNoise]);
      rect(x, y, tileSize, tileSize);
    }
  }
}