import { createEngine } from "countdown-engine"
import { Spring } from "countdown-utils"

const { renderer, input, math, run, finish, } = createEngine()
const { ctx, canvas } = renderer

let counter = 0

let backgroundw = 2000
let backgroundwh = 2000
let xbckgrnd = - backgroundw / 2
let ybckgrnd = - backgroundwh / 2

let targetw = backgroundw / 6
let targeth = backgroundw / 6
let xtrgt = - targetw / 2
let ytrgt = - targeth / 2

const arrows = [{
  x: 100,
  y: 100,
  spring: new Spring({
    position: 2000, // start position
    frequency: 10, // oscillations per second (approximate)
    halfLife: 0.1// time until amplitude is halved
  })
}]


const stretch = 0.00002

run(update)


var img = new Image()
img.src = './background.png'

var img2 = new Image()
img2.src = './cible.png'

var img3 = new Image()
img3.src = './flechette.png'


function update(dt) {

  const centerX = canvas.width / 2
  const centerY = canvas.height / 2




  if (input.isPressed()) {


    arrows[0].spring.target = 0
  }


  for (const arrow of arrows) {
    // update the spring (make it move)
    arrow.spring.step(dt) // deltaTime is in seconds
  }




  ctx.reset();
  ctx.translate(canvas.width / 2, canvas.height / 2)

  ctx.drawImage(img, xbckgrnd, ybckgrnd, backgroundw, backgroundwh)

  ctx.drawImage(img2, xtrgt, ytrgt, targetw, targeth)

  ctx.fillStyle = "black"
  ctx.beginPath()

  for (const arrow of arrows) {

    const speed = Math.abs(arrow.spring.velocity)
    const scaleX = 1 + speed * stretch
    const scaleY = 1 - speed * stretch

    const offsetX = arrow.spring.position
    const offsetY = arrow.spring.position * 0.3
    ctx.save();
    ctx.translate(arrow.x + offsetX, arrow.y + offsetY);
    ctx.scale(scaleX, scaleY)
    ctx.drawImage(img3, xtrgt, ytrgt, targetw, targeth)
    ctx.restore()
  }

  window.addEventListener("resize", () => {

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  });
  // ctx.ellipse(1000, 0, 20, 20, 0, 0, Math.PI * 2)
  // ctx.fill()

}
