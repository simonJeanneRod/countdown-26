import { createEngine } from "countdown-engine"

const { renderer, input, math, run, finish } = createEngine()
const { ctx, canvas } = renderer


let backgroundw = 2000
let backgroundwh = 2000
let xbckgrnd = -backgroundw / 2
let ybckgrnd = -backgroundwh / 2

let targetw = backgroundw / 6
let targeth = backgroundw / 6
let xtrgt = -targetw / 2
let ytrgt = -targeth / 2

const objects = []

createObject(-200, 100)
createObject(200, 300)


function createObject(x, y) {
	const obj = {
		x: x,
		y: y,
		vx: 0,
		vy: -1000,
		radius: 180, // demi-côté du carré
		fixed: true, // accroché au départ, tombe quand la souris passe dessus
	}

	objects.push(obj)
	return obj
}

const gravity = 2000   // accélération vers le bas, en pixels par seconde²
const bounce = 0.5     // part de la vitesse gardée au rebond (0 = s'arrête net)
const stretch = 0.00001// étirement selon la vitesse

run(update)


function update(dt) {

	// mouse position
	const mouseX = input.getX() - canvas.width / 2
	const mouseY = input.getY() - canvas.height / 2

	// survol : un objet accroché se décroche dès que la souris passe sur sa forme
	for (const obj of objects) {

		if (!obj.fixed) continue


		const dx = mouseX - obj.x
		const dy = mouseY - obj.y

		const pressed = input.isPressed()
		if (pressed)

			if (Math.abs(dx) < obj.radius && Math.abs(dy) < obj.radius) {
				obj.fixed = false
			}
	}

	// physique : la gravité accélère chaque objet libre, puis il avance selon sa vitesse
	for (const obj of objects) {

		if (obj.fixed) continue
		setTimeout
		obj.vy += gravity * dt
		if (obj.x > 0) {
			obj.vx += gravity / 4 * dt
		} else {
			obj.vx += - gravity / 4 * dt
		}
		obj.x += obj.vx * dt
		obj.y += obj.vy * dt

	}


	ctx.reset()
	ctx.translate(canvas.width / 2, canvas.height / 2)


	ctx.beginPath()
	ctx.rect(xbckgrnd, ybckgrnd, backgroundw, backgroundwh)
	ctx.fillStyle = "blue"
	ctx.fill()


	// dessin : chaque objet s'étire en hauteur selon la vitesse de sa chute
	for (const obj of objects) {

		const speed = Math.abs(obj.vy)
		const s = Math.min(speed * stretch, 0.5)
		const scaleX = 1 - s
		const scaleY = 1 + s

		ctx.save()
		ctx.translate(obj.x, obj.y)
		ctx.scale(scaleX, scaleY)
		ctx.beginPath()
		ctx.rect(-obj.radius, -obj.radius, obj.radius * 2, obj.radius * 2)
		ctx.fillStyle = "black"
		ctx.fill()
		ctx.restore()
	}
}