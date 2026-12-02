import { createEngine } from "countdown-engine"
import { Spring } from "countdown-utils"

const { renderer, input, math, run, finish } = createEngine()
const { ctx, canvas } = renderer
var img = new Image()

img.src = './background.png'
run(update)

var img = new Image()
img.src = './crabe.png'

const objects = []

for (let i = 0; i < 60; i++) {

  createObject(
    Math.random() * canvas.width,
    Math.random() * canvas.height
  )
}


function createObject(x, y, isFixed = false) {
  const obj = {
    x: x,
    y: y,
    vx: 0,
    vy: 0,
    radius: 200,
    isFixed: isFixed,
    randomForceX: 0,
    randomForceY: 0,
    timeSinceRandomForceChanged: Math.random() * 0.1
  }
  objects.push(obj)
  return obj;
}

let centerx = canvas.width / 2
let centery = canvas.height / 2

createObjectF(centerx - 464, centery - 645)
createObjectF(centerx - 275, centery - 709)
createObjectF(centerx - 180, centery - 739)
createObjectF(centerx - 82, centery - 758)
createObjectF(centerx + 17, centery - 763)
createObjectF(centerx + 116, centery - 760)
createObjectF(centerx + 215, centery - 744)
createObjectF(centerx + 307, centery - 709)
createObjectF(centerx + 385, centery - 647)
createObjectF(centerx + 449, centery - 571)
createObjectF(centerx + 499, centery - 485)
createObjectF(centerx + 528, centery - 390)
createObjectF(centerx + 508, centery - 294)
createObjectF(centerx + 454, centery - 211)
createObjectF(centerx + 387, centery - 137)
createObjectF(centerx + 309, centery - 76)
createObjectF(centerx + 222, centery - 27)
createObjectF(centerx + 135, centery + 21)
createObjectF(centerx + 67, centery + 91)
createObjectF(centerx - 2, centery + 161)
createObjectF(centerx - 70, centery + 231)
createObjectF(centerx - 138, centery + 301)
createObjectF(centerx - 207, centery + 371)
createObjectF(centerx - 275, centery + 441)
createObjectF(centerx - 343, centery + 511)
createObjectF(centerx - 412, centery + 581)
createObjectF(centerx - 480, centery + 651)
createObjectF(centerx - 548, centery + 721)
createObjectF(centerx - 616, centery + 790)
createObjectF(centerx - 512, centery + 790)
createObjectF(centerx - 408, centery + 790)
createObjectF(centerx - 304, centery + 790)
createObjectF(centerx - 200, centery + 790)
createObjectF(centerx - 96, centery + 790)
createObjectF(centerx + 8, centery + 790)
createObjectF(centerx + 112, centery + 790)
createObjectF(centerx + 217, centery + 790)
createObjectF(centerx + 321, centery + 790)
createObjectF(centerx + 425, centery + 790)

function createObjectF(x, y) {
  const obj = {
    x: x,
    y: y,
    vx: 0,
    vy: 0,
    radius: 70,
    touched: false,
    isFixed: true,

    randomForceX: 0,
    randomForceY: 0,
    timeSinceRandomForceChanged: Math.random() * 0.1
  }
  objects.push(obj)
  return obj;
}


function update(dt) {


  const mouseX = input.getX()
  const mouseY = input.getY()


  // fixed objects become repilsive when touched by the mouse
  // fixed objects become repulsive when touched by the mouse
  for (const obj of objects) {
    if (obj.isFixed) {
      const dx = mouseX - obj.x;
      const dy = mouseY - obj.y;
      const distance = Math.sqrt(dx * dx + dy * dy);

      if (distance < obj.radius) {
        obj.touched = true;
      }
    }
  }

  for (const obj of objects) {

    if (!obj.isFixed) {

      let accelerationX = 0;
      let accelerationY = 0;


      //static shape repulsion
      for (const other of objects) {
        if (obj !== other && other.isFixed) {
          if (other.touched) {
            const dx = obj.x - other.x;
            const dy = obj.y - other.y;
            const distance = Math.sqrt(dx * dx + dy * dy);
            const minDistance = obj.radius + other.radius;

            if (distance < minDistance) {
              const forceFactor = 200;
              accelerationX += (dx / distance) * forceFactor;
              accelerationY += (dy / distance) * forceFactor;
            }
          }
        }
      }



      // shape repulstion
      for (const other of objects) {
        if (obj !== other && (!other.isFixed || other.touched)) {
          const dx = obj.x - other.x;
          const dy = obj.y - other.y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          const minDistance = obj.radius + other.radius / 2;

          if (distance < minDistance) {
            const forceFactor = 1000;
            accelerationX += (dx / distance) * forceFactor;
            accelerationY += (dy / distance) * forceFactor;



          }
        }
      }
      // border repulsion

      const borderForceFactor = 15000;
      if (obj.x > canvas.width + 250 - obj.radius) {
        accelerationX += -borderForceFactor;
      }
      if (obj.x < obj.radius - 250) {
        accelerationX += borderForceFactor;
      }
      if (obj.y > canvas.height + 250 - obj.radius) {
        accelerationY += -borderForceFactor;
      }
      if (obj.y < obj.radius - 250) {
        accelerationY += borderForceFactor;
      }

      // mouse push
      const dx = mouseX - obj.x;
      const dy = mouseY - obj.y;
      const distance = Math.sqrt(dx * dx + dy * dy);

      const forceFactor = 10;
      if (distance < 200
      ) {
        accelerationX += -dx * forceFactor;
        accelerationY += -dy * forceFactor;
      }

      // random movement
      obj.timeSinceRandomForceChanged += dt;
      if (obj.timeSinceRandomForceChanged > 0.5) {
        const randomForce = 1000;
        obj.timeSinceRandomForceChanged = 0;
        obj.randomForceX = (Math.random() - 0.5) * randomForce;
        obj.randomForceY = (Math.random() - 0.5) * randomForce;
      }

      accelerationX += obj.randomForceX;
      accelerationY += obj.randomForceY;


      obj.vx += accelerationX * dt;
      obj.vy += accelerationY * dt;
      obj.vx *= 0.95;
      obj.vy *= 0.95;
      obj.x += obj.vx * dt;
      obj.y += obj.vy * dt;


    }
  }


  for (const obj of objects) {


    ctx.globalAlpha = obj.isFixed ? 0 : 1


    const rotation = Math.atan2(obj.vy, obj.vx);
    ctx.save()
    ctx.beginPath()
    ctx.translate(obj.x, obj.y);
    ctx.rotate(rotation)
    ctx.drawImage(img, - obj.radius, - obj.radius, obj.radius * 2, obj.radius * 2)
    ctx.restore()

  }
}

