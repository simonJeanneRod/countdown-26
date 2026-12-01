import { createEngine } from "countdown-engine"
import { Spring } from "countdown-utils"

const { renderer, input, math, run, finish } = createEngine()
const { ctx, canvas } = renderer
run(update)


const objects = []

for (let i = 0; i < 90; i++) {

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
    radius: 100,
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

createObjectF(centerx + 9, centery - 180)
createObjectF(centerx - 338, centery + 112.5)
createObjectF(centerx - 454, centery + 502.5)
createObjectF(centerx - 685, centery + 795)
createObjectF(centerx - 338, centery + 795)
createObjectF(centerx + 148, centery + 795)
createObjectF(centerx + 472, centery + 795)
createObjectF(centerx + 356, centery - 180)
createObjectF(centerx + 587.5, centery - 505)
createObjectF(centerx + 356, centery - 862.5)
createObjectF(centerx - 68, centery - 927.5)
createObjectF(centerx - 515, centery - 693.5)

function createObjectF(x, y) {
  const obj = {
    x: x,
    y: y,
    vx: 0,
    vy: 0,
    radius: 150,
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

  for (const obj of objects) {

    if (!obj.isFixed) {

      let accelerationX = 0;
      let accelerationY = 0;


      //static shape repulsion
      for (const other of objects) {
        if (obj !== other && other.isFixed) {
          const dx = obj.x - other.x;
          const dy = obj.y - other.y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          const minDistance = obj.radius + other.radius * 1.5;

          if (distance < minDistance) {
            const forceFactor = 50;
            accelerationX += (dx / distance) * forceFactor;
            accelerationY += (dy / distance) * forceFactor;
          }
        }
      }

      // shape repulstion
      for (const other of objects) {
        if (obj !== other) {
          const dx = obj.x - other.x;
          const dy = obj.y - other.y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          const minDistance = obj.radius + other.radius;

          if (distance < minDistance) {
            const forceFactor = 300;
            accelerationX += (dx / distance) * forceFactor;
            accelerationY += (dy / distance) * forceFactor;



          }
        }
      }
      // border repulsion

      const borderForceFactor = 15000;
      if (obj.x > canvas.width + 200 - obj.radius) {
        accelerationX += -borderForceFactor;
      }
      if (obj.x < obj.radius - 200) {
        accelerationX += borderForceFactor;
      }
      if (obj.y > canvas.height + 200 - obj.radius) {
        accelerationY += -borderForceFactor;
      }
      if (obj.y < obj.radius - 200) {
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
        const randomForce = 100;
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


    ctx.fillStyle = obj.isFixed ? "white" : "red"
    ctx.s

    const rotation = Math.atan2(obj.vy, obj.vx);
    ctx.save()
    ctx.beginPath()
    ctx.translate(obj.x, obj.y);
    ctx.rotate(rotation)
    ctx.rect(- obj.radius, - obj.radius, obj.radius * 2, obj.radius * 2)
    ctx.fill()
    ctx.restore()

  }
}

