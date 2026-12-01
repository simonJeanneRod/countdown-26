import { createEngine } from "countdown-engine"
import { Spring } from "countdown-utils"

const { renderer, input, math, run, finish } = createEngine()
const { ctx, canvas } = renderer
run(update)


const objects = []

for (let i = 0; i < 20; i++) {

  createObject(
    Math.random() * canvas.width,
    Math.random() * canvas.height
  )
}


function createObject(x, y, radius) {
  const obj = {
    x: x,
    y: y,
    vx: 0,
    vy: 0,
    radius: 100,
    isFixed: false,
    randomForceX: 0,
    randomForceY: 0,
    timeSinceRandomForceChanged: Math.random() * 0.5
  }
  objects.push(obj)
  return obj;
}
createObjectF(300, 300, 200)



function createObjectF(x, y, radius) {
  const obj = {
    x: x,
    y: y,
    vx: 0,
    vy: 0,
    radius: radius,
    isFixed: true,
    randomForceX: 0,
    randomForceY: 0,
    timeSinceRandomForceChanged: Math.random() * 0.5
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
          const minDistance = obj.radius + other.radius * 2;

          if (distance < minDistance) {
            const forceFactor = 1000;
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
            const forceFactor = 1000;
            accelerationX += (dx / distance) * forceFactor;
            accelerationY += (dy / distance) * forceFactor;
          }
        }
      }

      // border collision
      const borderForceFactor = 1000;
      if obj.x > canvas.width - obj.radius) {
        accelerationX += -borderForceFactor;
      }
      if (obj.x < obj.radius) {
        accelerationX += borderForceFactor;
      }
      if (obj.y > canvas.height - obj.radius) {
        accelerationY += -borderForceFactor;
      }
      if (obj.y < obj.radius) {
        accelerationY += borderForceFactor;
      }



      // mouse push
      const dx = mouseX - obj.x;
      const dy = mouseY - obj.y;
      const distance = Math.sqrt(dx * dx + dy * dy);

      const forceFactor = 100;
      if (distance < 200
      ) {
        accelerationX += -dx * forceFactor;
        accelerationY += -dy * forceFactor;
      }

      // random movement
      obj.timeSinceRandomForceChanged += dt;
      if (obj.timeSinceRandomForceChanged > 0.5) {
        const randomForce = 500;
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


    ctx.fillStyle = obj.isFixed ? "black" : "red"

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
