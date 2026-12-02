import { createEngine } from "countdown-engine"
import { Spring } from "countdown-utils"

const { renderer, input, math, run, finish, } = createEngine()
const { ctx, canvas } = renderer


let backgroundw = 2000
let backgroundwh = 2000
let xbckgrnd = - backgroundw / 2
let ybckgrnd = - backgroundwh / 2

let targetw = backgroundw / 5.5
let targeth = backgroundw / 5.5
let xtrgt = - 0
let ytrgt = - 0


const targets3 = [
  [0, -200],     // cible 0 : pointe du milieu
  [200, 75],     // cible 1 : bas droite
  [200, -460],   // cible 2 : haut droite
  [-150, 190],   // cible 3 : bas gauche
  [-150, -460],  // cible 4 : haut gauche
]


const points3 = [
  [270, -30, 0], [177, -40, 0], [80, 20, 0],

  [400, 130, 1], [377, 260, 1], [275, 230, 1],

  [330, -369, 2], [377, -287, 2], [350, -205, 2],

  [119, 350, 3], [27, 330, 3], [-65, 387, 3],

  [-65, -263, 4], [27, -287, 4], [119, -320, 4],
]

const arrows = points3.map(([x, y, cible]) => ({
  x: x,
  y: y,
  cible: cible,
  shot: false,
  spring: new Spring({
    position: 2000,
    frequency: 30,
    halfLife: 0.1
  })
}))


const stretch = 0.0000002

run(update)


var img = new Image()
img.src = './background.png'

var img2 = new Image()
img2.src = './cible.png'

var img3 = new Image()
img3.src = './flechette.png'


let counter = 0
let counter_pressed = false

function update(dt) {

  const pressed = input.isPressed()


  if (pressed && !counter_pressed) {
    const mouseX = input.getX() - canvas.width / 2
    const mouseY = input.getY() - canvas.height / 2

    for (let i = 0; i < targets3.length; i++) {
      const [x, y] = targets3[i]

      const clicked = Math.hypot(mouseX - (x + 205), mouseY - (y + 235)) < 130

      if (clicked) {
        for (const arrow of arrows) {
          if (arrow.cible === i && !arrow.shot) {
            arrow.shot = true
            arrow.spring.target = 0
            counter++
            console.log(counter)
            break
          }
        }
      }
    }
  }

  counter_pressed = pressed



  const centerX = canvas.width / 2
  const centerY = canvas.height / 2





  for (const arrow of arrows) {
    // update the spring 
    arrow.spring.step(dt)

  }




  ctx.reset();
  ctx.translate(canvas.width / 2, canvas.height / 2)

  ctx.drawImage(img, xbckgrnd, ybckgrnd, backgroundw, backgroundwh)




  for (const [x, y] of targets3) {
    ctx.drawImage(img2, xtrgt + x, ytrgt + y, targetw, targeth)
  }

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


}