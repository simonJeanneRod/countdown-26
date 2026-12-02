import { createEngine } from "countdown-engine"
import { Spring } from "countdown-utils"

const { renderer, input, math, run, finish } = createEngine()
const { ctx, canvas } = renderer
var img = new Image()



run(update)


var img1 = new Image()
img1.src = './crabe1.png'

var img2 = new Image()
img2.src = './crabe2.png'

var img3 = new Image()
img3.src = './background2.png'


const objects = []

for (let i = 0; i < 25; i++) {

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
    radius: 180,
    isFixed: isFixed,
    randomForceX: 0,
    randomForceY: 0,
    timeSinceRandomForceChanged: Math.random() * 0.1,
    rotation: Math.random() * Math.PI * 2
  }
  objects.push(obj)
  return obj;
}

let centerx = canvas.width / 2
let centery = canvas.height / 2

createObjectF(centerx - 464, centery - 645)   // crochet à gauche
createObjectF(centerx - 180, centery - 739)
createObjectF(centerx + 116, centery - 760)   // sommet
createObjectF(centerx + 385, centery - 647)
createObjectF(centerx + 528, centery - 390)   // flanc droit
createObjectF(centerx + 387, centery - 137)
createObjectF(centerx + 135, centery + 21)    // début de la diagonale
createObjectF(centerx - 115, centery + 277)
createObjectF(centerx - 366, centery + 534)
createObjectF(centerx - 616, centery + 790)   // coin en bas à gauche
createObjectF(centerx - 269, centery + 790)
createObjectF(centerx + 78, centery + 790)
createObjectF(centerx + 425, centery + 790)   // bout de la base

function createObjectF(x, y) {
  const obj = {
    x: x,
    y: y,
    vx: 0,
    vy: 0,
    radius: 150,
    touched: false,
    isFixed: true,

    randomForceX: 0,
    randomForceY: 0,
    timeSinceRandomForceChanged: Math.random() * 0.1,
  }
  objects.push(obj)
  return obj;
}


function update(dt) {
  ctx.drawImage(img3, 0, 0, canvas.width, canvas.width)

  const mouseX = input.getX()
  const mouseY = input.getY()


  // fixed objects become repilsive when touched by the mouse
  // fixed objects become repulsive when touched by the mouse
  for (const obj of objects) {
    if (!obj.isFixed) {
      const dx = mouseX - obj.x;
      const dy = mouseY - obj.y;
      const distance = Math.sqrt(dx * dx + dy * dy);

      if (distance < obj.radius) {
        obj.touched = true;
      }
    }
  }



  //find target

  for (const obj of objects) {

    if (!obj.isFixed || obj.target)
      continue;

    for (const other of objects) {
      if (obj !== other && other.touched && !other.hasTarget) {

        const dx = obj.x - other.x;
        const dy = obj.y - other.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        const minDistance = obj.radius + other.radius;

        if (distance < minDistance) {

          obj.target = other;
          other.hasTarget = true;
          break;
        }

      }
    }
  }

  for (const obj of objects) {
    obj.accelerationX = 0;
    obj.accelerationY = 0;
  }
  for (const obj of objects) {

    if (obj.target) {

      const dx = obj.x - obj.target.x;
      const dy = obj.y - obj.target.y;
      const distance = Math.sqrt(dx * dx + dy * dy);

      const forceFactor = 2000;
      obj.target.accelerationX += (dx / distance) * forceFactor;
      obj.target.accelerationY += (dy / distance) * forceFactor;
    }

  }
  for (const obj of objects) {

    if (!obj.isFixed) {



      // shape repulstion
      for (const other of objects) {
        if (obj !== other && (!other.isFixed || other.touched)) {
          const dx = obj.x - other.x;
          const dy = obj.y - other.y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          const minDistance = obj.radius + other.radius / 2;

          if (distance < minDistance) {
            const forceFactor = 1000;
            obj.accelerationX += (dx / distance) * forceFactor;
            obj.accelerationY += (dy / distance) * forceFactor;



          }
        }
      }
      // border repulsion

      const borderForceFactor = 15000;
      if (obj.x > canvas.width + 30 - obj.radius) {
        obj.accelerationX += -borderForceFactor;
      }
      if (obj.x < obj.radius - 30) {
        obj.accelerationX += borderForceFactor;
      }
      if (obj.y > canvas.height + 30 - obj.radius) {
        obj.accelerationY += -borderForceFactor;
      }
      if (obj.y < obj.radius - 30) {
        obj.accelerationY += borderForceFactor;
      }

      // mouse push
      const dx = mouseX - obj.x;
      const dy = mouseY - obj.y;
      const distance = Math.sqrt(dx * dx + dy * dy);

      const forceFactor = 20;
      if (distance < 300
      ) {
        obj.accelerationX += -dx * forceFactor;
        obj.accelerationY += -dy * forceFactor;
      }

      // random movement
      obj.timeSinceRandomForceChanged += dt;
      if (obj.timeSinceRandomForceChanged > 0.5) {
        const randomForce = 1000;
        obj.timeSinceRandomForceChanged = 0;
        obj.randomForceX = (Math.random() - 0.5) * randomForce;
        obj.randomForceY = (Math.random() - 0.5) * randomForce;
      }

      obj.accelerationX += obj.randomForceX;
      obj.accelerationY += obj.randomForceY;


      obj.vx += obj.accelerationX * dt;
      obj.vy += obj.accelerationY * dt;
      obj.vx *= 0.95;
      obj.vy *= 0.95;
      obj.x += obj.vx * dt;
      obj.y += obj.vy * dt;


    }

    if (math.len(obj.vx, obj.vy) > 50) {
      const targetRotation = Math.atan2(obj.vy, obj.vx);
      obj.rotation = math.lerpAngleRad(obj.rotation, targetRotation, 0.01);
    }
  }

  const debug = false
  for (const obj of objects) {


    const staticAlpha = debug ? 0.5 : 0;
    ctx.globalAlpha = obj.isFixed ? staticAlpha : 1


    ctx.save()
    ctx.beginPath()
    ctx.translate(obj.x, obj.y);
    ctx.rotate(obj.rotation)
    ctx.arc(0, 0, obj.radius, obj.radius, 0, Math.PI * 2);

    if (debug) {

      ctx.fillStyle = obj.touched ? "red" : "green"
      if (obj.target || obj.hasTarget) {
        ctx.strokeStyle = "blue"
        ctx.lineWidth = 15;
        ctx.stroke();
      }

      ctx.fill();
    }
    ctx.save()
    const legRotation = Math.sin((obj.x + obj.y) / 8) * 0.1;
    ctx.rotate(legRotation);

    ctx.drawImage(img2, - obj.radius, - obj.radius, obj.radius * 2, obj.radius * 2)

    ctx.restore()

    ctx.drawImage(img1, - obj.radius, - obj.radius, obj.radius * 2, obj.radius * 2)

    ctx.restore()

  }

}

