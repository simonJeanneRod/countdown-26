import { createEngine } from "countdown-engine"
import { VerletPhysics, DragManager } from "countdown-utils"

const { renderer, input, math, run, finish, } = createEngine()
const { ctx, canvas } = renderer


const physics = new VerletPhysics()
physics.gravityY = 2000

const dragManager = new DragManager()

let backgroundw = 2000
let backgroundwh = 2000
let xbckgrnd = -backgroundw / 2
let ybckgrnd = -backgroundwh / 2

let targetw = backgroundw / 6
let targeth = backgroundw / 6
let xtrgt = -targetw / 2
let ytrgt = -targeth / 2

var imglampadaire = new Image()
imglampadaire.src = './lampadaire.png'

var imgparabole = new Image()
imgparabole.src = './parabole.png'

var imgantenne = new Image()
imgantenne.src = './antenne.png'

var imgpanneau = new Image()
imgpanneau.src = './panneau.png'

var imgeclair = new Image()
imgeclair.src = './eclair.png'

let eclair = null


const objects = []

createObject(-285, -250, 400, imgparabole)
createObject(400, 200, 450, imgpanneau)
createObject(600, -700, 450, imgantenne)


function createObject(x, y, radius, img) {
	const obj = {
		img: img,
		x: x,
		y: y,
		radius: radius,
		vx: 0,
		vy: -1000,
		fixed: true,
	}

	objects.push(obj)
	return obj
}


const gravity = 5000
const bounce = 0.1
const stretch = 0.000001

const cables = []

function createCable(xstart, ystart, xend, yend) {
	const chain = physics.createChain({
		startPositionX: canvas.width / 2 + xstart,
		startPositionY: canvas.height / 2 + ystart,
		endPositionX: canvas.width / 2 + xend,
		endPositionY: canvas.height / 2 + yend,
		elementCount: 23,
		linkOptions: {
			stiffness: 1
		},
		bodyOptions: {
			drag: 0.1,
			radius: 50
		}
	})

	chain.bodies[0].isFixed = true
	chain.bodies[chain.bodies.length - 1].isFixed = true

	for (const o of chain.bodies) {
		if (o.isFixed) continue
		dragManager.createDragObject({
			target: o,
			onStartDrag: o => {
				o.isFixed = true
			},
			onStopDrag: o => {
				o.isFixed = false
			}
		})
	}

	cables.push(chain)
	return chain
}

createCable(100, -500, -canvas.width / 2, 0)
createCable(100, -500, -canvas.width / 2 - 100, -300)

createCable(200, -500, canvas.width / 2 + 100, -200)
createCable(100, 750, canvas.width / 2 + 100, 150)

createCable(-130, 560, -canvas.width * 50, 400)

run(update)



function update(dt) {


	// physique cable
	physics.bounds = {
		bottom: canvas.height
	}

	dragManager.update(input.getX(), input.getY(), input.isPressed())
	physics.update(dt)


	const mouseX = input.getX() - canvas.width / 2
	const mouseY = input.getY() - canvas.height / 2
	const pressed = input.isPressed()

	// survol 
	for (const obj of objects) {

		if (!obj.fixed) continue

		const dx = mouseX - obj.x
		const dy = mouseY - obj.y

		// négatif + changement d'état

		if (pressed && Math.abs(dx) < obj.radius && Math.abs(dy) < obj.radius) {

			canvas.style.filter = "invert(1)"

			obj.fixed = false

			eclair = { x: 500, y: 0, }

			setTimeout(() => {
				canvas.style.filter = "none"
				eclair = null
			}, 200)
		}

	}

	// physique 
	for (const obj of objects) {

		if (obj.fixed) continue

		obj.vy += gravity * dt
		if (obj.x > 0) {
			obj.vx += gravity / 4 * dt
		} else {
			obj.vx += -gravity / 4 * dt
		}
		obj.x += obj.vx * dt
		obj.y += obj.vy * dt
	}



	ctx.reset()
	ctx.translate(canvas.width / 2, canvas.height / 2)

	// lampadaire
	ctx.beginPath()
	ctx.rect(-canvas.width / 2, -canvas.height / 2, canvas.width, canvas.height)
	ctx.fillStyle = "white"
	ctx.fill()

	ctx.beginPath()
	ctx.drawImage(imglampadaire, xbckgrnd, ybckgrnd, backgroundw, backgroundwh)
	ctx.fillStyle = "white"
	ctx.fill()

	// dessin carré
	for (const obj of objects) {

		const speed = Math.abs(obj.vy)
		const s = Math.min(speed * stretch, 0.5)
		const scaleX = 1 - s
		const scaleY = 1 + s

		ctx.save()
		ctx.translate(obj.x, obj.y)
		ctx.scale(scaleX, scaleY)
		ctx.beginPath()
		ctx.drawImage(obj.img, - obj.radius, -obj.radius, obj.radius * 2, obj.radius * 2)
		ctx.fillStyle = "black"
		ctx.fill()
		ctx.restore()
	}


	// câbles

	ctx.resetTransform()

	// éclair

	if (eclair) {
		ctx.drawImage(imgeclair, eclair.x, eclair.y, 2400, 1500)
	}

	ctx.lineWidth = 10
	ctx.strokeStyle = "black"
	ctx.lineJoin = "round"

	for (const chain of cables) {
		ctx.beginPath()
		ctx.moveTo(chain.bodies[0].positionX, chain.bodies[0].positionY)
		for (const body of chain.bodies) {
			ctx.lineTo(body.positionX, body.positionY)
		}
		ctx.stroke()
	}

}