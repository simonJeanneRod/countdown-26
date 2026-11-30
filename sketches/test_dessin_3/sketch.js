import { createEngine } from "countdown-engine"
import { Spring } from "countdown-utils"

const { renderer, input, math, run, finish, } = createEngine()
const { ctx, canvas } = renderer
run(update)

const spring = new Spring({
  position: 0,
  frequency: 2.5,
  halfLife: 0.05
})

function drawShape(ctx, xoff, yoff) {
  ctx.beginPath();
  ctx.moveTo(171 + xoff, 137 + yoff);
  ctx.bezierCurveTo(171 + xoff, 137 + yoff, 171 + xoff, 73 + yoff, 227 + xoff, 72 + yoff);
  ctx.bezierCurveTo(272 + xoff, 71 + yoff, 294 + xoff, 105 + yoff, 294 + xoff, 142 + yoff);
  ctx.bezierCurveTo(294 + xoff, 175 + yoff, 268 + xoff, 200 + yoff, 235 + xoff, 201 + yoff);
  ctx.bezierCurveTo(235 + xoff, 201 + yoff, 236 + xoff, 234 + yoff, 236 + xoff, 234 + yoff);
  ctx.bezierCurveTo(279 + xoff, 234 + yoff, 303 + xoff, 253 + yoff, 304 + xoff, 280 + yoff);
  ctx.bezierCurveTo(306 + xoff, 327 + yoff, 259 + xoff, 334 + yoff, 239 + xoff, 334 + yoff);
  ctx.bezierCurveTo(179 + xoff, 333 + yoff, 167 + xoff, 292 + yoff, 165 + xoff, 270 + yoff);
  ctx.bezierCurveTo(165 + xoff, 270 + yoff, 113 + xoff, 269 + yoff, 113 + xoff, 269 + yoff);
  ctx.bezierCurveTo(116 + xoff, 345 + yoff, 195 + xoff, 376 + yoff, 235 + xoff, 377 + yoff);
  ctx.bezierCurveTo(283 + xoff, 378 + yoff, 362 + xoff, 356 + yoff, 361 + xoff, 281 + yoff);
  ctx.bezierCurveTo(360 + xoff, 227 + yoff, 306 + xoff, 209 + yoff, 307 + xoff, 211 + yoff);
  ctx.bezierCurveTo(307 + xoff, 211 + yoff, 353 + xoff, 205 + yoff, 351 + xoff, 120 + yoff);
  ctx.bezierCurveTo(350 + xoff, 64 + yoff, 292 + xoff, 36 + yoff, 226 + xoff, 35 + yoff);
  ctx.bezierCurveTo(149 + xoff, 34 + yoff, 112 + xoff, 104 + yoff, 117 + xoff, 138 + yoff);
  ctx.stroke();
}
function update(dt) {

  if (input.isPressed()) {
    spring.target = 0
  }
  else {
    spring.target = 1
  }

  spring.step(dt)

  const x = canvas.width / 2;
  const y = canvas.height / 2;
  const scale = Math.max(spring.position, 0)

  ctx.fillStyle = "white"
  ctx.fillRect(0, 0, canvas.width, canvas.height)

  ctx.fillStyle = "black"
  ctx.textBaseline = "middle"
  ctx.font = `${canvas.height}px Helvetica Neue, Helvetica , bold`
  ctx.textAlign = "center"
  ctx.translate(x, y)
  ctx.scale(scale, scale)
  ctx.beginPath();
  ctx.lineWidth = 1
  ctx.moveTo(125, 125);
  ctx.lineTo(200, 125);


  drawShape(ctx, 200, 125)
  ctx.closePath()
  ctx.fill()
  ctx.stroke();




  if (scale <= 0) {
    finish()
  }

}
