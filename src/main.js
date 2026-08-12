import './style.css'
import * as THREE from 'three'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

// --- 3D Background Setup ---
const canvas = document.querySelector('#bg-canvas')
const scene = new THREE.Scene()
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000)
const renderer = new THREE.WebGLRenderer({
    canvas: canvas,
    alpha: true,
    antialias: true
})

renderer.setSize(window.innerWidth, window.innerHeight)
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))

// 1. Create a Circle Texture programmatically (No image file needed)
const createCircleTexture = () => {
    const size = 64
    const canvas = document.createElement('canvas')
    canvas.width = size
    canvas.height = size
    const context = canvas.getContext('2d')

    context.beginPath()
    context.arc(size / 2, size / 2, size / 2, 0, Math.PI * 2)
    context.fillStyle = '#ffffff'
    context.fill()

    return new THREE.CanvasTexture(canvas)
}
const circleTexture = createCircleTexture()

// 2. Define your Color Palette
const palette = [
    new THREE.Color('#C0C0C0'), // Silver
    new THREE.Color('#FF00FF'), // Pink (Magenta)
    new THREE.Color('#800080')  // Purple
]

// --- PARTICLE SYSTEM 1 (Main field) ---
const particlesGeometry = new THREE.BufferGeometry()
const particlesCount = 2000
const posArray = new Float32Array(particlesCount * 3)
const colorArray = new Float32Array(particlesCount * 3) // Array for colors

for (let i = 0; i < particlesCount * 3; i += 3) {
    // Position
    posArray[i] = (Math.random() - 0.5) * 15
    posArray[i + 1] = (Math.random() - 0.5) * 15
    posArray[i + 2] = (Math.random() - 0.5) * 15

    // Color: Pick a random color from the palette for this specific particle
    const randomColor = palette[Math.floor(Math.random() * palette.length)]
    colorArray[i] = randomColor.r
    colorArray[i + 1] = randomColor.g
    colorArray[i + 2] = randomColor.b
}

particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3))
particlesGeometry.setAttribute('color', new THREE.BufferAttribute(colorArray, 3))

const particlesMaterial = new THREE.PointsMaterial({
    size: 0.05, // Increased slightly so circle shape is visible
    map: circleTexture, // Use the circle texture
    transparent: true,
    alphaMap: circleTexture, // Helps with transparency edges
    vertexColors: true, // IMPORTANT: Tells Three.js to use the colors array we created
    depthWrite: false, // Prevents particles from blocking each other
    opacity: 0.9,
    blending: THREE.AdditiveBlending
})

// --- PARTICLE SYSTEM 2 (Background Depth) ---
const particlesGeometry2 = new THREE.BufferGeometry()
const particlesCount2 = 1000
const posArray2 = new Float32Array(particlesCount2 * 3)
const colorArray2 = new Float32Array(particlesCount2 * 3)

for (let i = 0; i < particlesCount2 * 3; i += 3) {
    // Position (Wider spread)
    posArray2[i] = (Math.random() - 0.5) * 20
    posArray2[i + 1] = (Math.random() - 0.5) * 20
    posArray2[i + 2] = (Math.random() - 0.5) * 20

    // Color (Same palette mix)
    const randomColor = palette[Math.floor(Math.random() * palette.length)]
    colorArray2[i] = randomColor.r
    colorArray2[i + 1] = randomColor.g
    colorArray2[i + 2] = randomColor.b
}

particlesGeometry2.setAttribute('position', new THREE.BufferAttribute(posArray2, 3))
particlesGeometry2.setAttribute('color', new THREE.BufferAttribute(colorArray2, 3))

const particlesMaterial2 = new THREE.PointsMaterial({
    size: 0.08,
    map: circleTexture,
    transparent: true,
    alphaMap: circleTexture,
    vertexColors: true,
    depthWrite: false,
    opacity: 0.6,
    blending: THREE.AdditiveBlending
})

const particlesMesh = new THREE.Points(particlesGeometry, particlesMaterial)
const particlesMesh2 = new THREE.Points(particlesGeometry2, particlesMaterial2)
scene.add(particlesMesh)
scene.add(particlesMesh2)

camera.position.z = 3
// Mouse interaction
let mouseX = 0
let mouseY = 0

document.addEventListener('mousemove', (event) => {
    mouseX = event.clientX / window.innerWidth - 0.5
    mouseY = event.clientY / window.innerHeight - 0.5
})

// Animation Loop
const clock = new THREE.Clock()

const tick = () => {
    const elapsedTime = clock.getElapsedTime()

    // Rotate entire system slowly
    particlesMesh.rotation.y = elapsedTime * 0.05
    particlesMesh.rotation.x = elapsedTime * 0.02
    particlesMesh2.rotation.y = elapsedTime * 0.03 + 1 // Offset
    particlesMesh2.rotation.x = -elapsedTime * 0.02

    // Mouse parallax
    particlesMesh.rotation.y += mouseX * 0.1
    particlesMesh.rotation.x += mouseY * 0.1

    renderer.render(scene, camera)
    window.requestAnimationFrame(tick)
}

tick()

// Resize handler
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight
    camera.updateProjectionMatrix()
    renderer.setSize(window.innerWidth, window.innerHeight)
})


// --- Project Overlay Logic is handled by index.html script ---


// --- GSAP Animations ---
gsap.from('nav', {
    y: -50,
    opacity: 0,
    duration: 1,
    ease: 'power4.out',
    delay: 0.2
})

gsap.from('header h1', {
    y: 100,
    opacity: 0,
    duration: 1.5,
    ease: 'power4.out',
    delay: 0.5
})

gsap.from('header p', {
    y: 50,
    opacity: 0,
    duration: 1.5,
    ease: 'power4.out',
    delay: 0.8
})

gsap.from('.order-1.md\\:order-2', { // Profile image container
    scale: 0.8,
    opacity: 0,
    duration: 1.5,
    ease: 'power2.out',
    delay: 0.2
})



// Scroll Animations for Projects
const projectCards = document.querySelectorAll('.project-card')
projectCards.forEach((card, index) => {
    gsap.from(card, {
        scrollTrigger: {
            trigger: card,
            start: 'top 85%',
        },
        y: 100,
        opacity: 0,
        duration: 0.8,
        delay: index * 0.1,
        ease: 'power3.out'
    })
})

// Footer Animation
gsap.from('footer h2', {
    scrollTrigger: {
        trigger: 'footer',
        start: 'top 80%',
    },
    y: 50,
    opacity: 0,
    duration: 1,
    ease: 'power3.out'
})
