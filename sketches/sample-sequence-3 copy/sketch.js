import { createEngine } from "countdown-engine"
import { Spring } from "countdown-utils"

const { renderer, input, math, run, finish, } = createEngine()
const { ctx, canvas } = renderer

let backgroundw = 2000
let backgroundwh = 2000
let xbckgrnd = canvas.width / 2 - backgroundw / 2
let ybckgrnd = canvas.height / 2 - backgroundwh / 2

let targetw = backgroundw / 6
let targeth = backgroundw / 6
let xtrgt = canvas.width / 2 - targetw / 2
let ytrgt = canvas.height / 2 - targeth / 2

const spring = new Spring({
  position: 0, // start position
  frequency: 100, // oscillations per second (approximate)
  halfLife: 0.1// time until amplitude is halved
})
const stretch = 0.0002

run(update)


var img = new Image()
img.src = './background.png'

var img2 = new Image()
img2.src = './cible.png'

var img3 = new Image()
img2.src = './cible.png'


function update(dt) {


  ctx.drawImage(img, xbckgrnd, ybckgrnd, backgroundw, backgroundwh)

  ctx.drawImage(img2, xtrgt, ytrgt, targetw, targeth)



  if (input.isPressed()) {
    spring.target = -1000
  }


  // update the spring (make it move)
  spring.step(dt) // deltaTime is in seconds

  // spring "position" can be mapped to anything,
  // including positions, scale, rotations etc
  // it's just a number that tries to reach a target number
  const x = spring.position

  const speed = Math.abs(spring.velocity)
  const scaleX = 1 + speed * stretch
  const scaleY = 1 - speed * stretch



  ctx.translate(canvas.width / 2 + x, canvas.height / 2)
  ctx.scale(scaleX, scaleY)

  ctx.fillStyle = "black"
  ctx.beginPath()
  ctx.ellipse(1000, 0, 20, 20, 0, 0, Math.PI * 2)
  ctx.fill()

}
