const canvas = document.getElementById('paintCanvas')
const ctx = canvas.getContext('2d')
const clearBtn = document.getElementById('clearBtn')
//drawing state
let isDrawing = false
let brushColor = "#cfd0d3"
let brushWidth = 5

//mousedown and mouseup
//user click and hold the board -> drawing start
canvas.addEventListener('mousedown', (event)=>{
    isDrawing = true
    ctx.beginPath()
    ctx.moveTo(event.offsetX, event.offsetY)
})
//Drawing close  
canvas.addEventListener('mouseup', ()=>{
isDrawing = false
ctx.closePath()
})

//mouse move event
canvas.addEventListener('mousemove', (event)=>{
    if(!isDrawing) return
    ctx.lineWidth = brushWidth
    ctx.lineCap = 'round'  // smooth corners
    ctx.strokeStyle = brushColor

    ctx.lineTo(event.offsetX, event.offsetY)
    ctx.stroke() //line visible to screen
   

})
canvas.addEventListener('mouseleave', ()=>{
    isDrawing = false
})
canvas.addEventListener('mouseenter', ()=>{
    console.log("you can draw!")
})
//clear board
clearBtn.addEventListener('click', ()=>{
    ctx.clearRect(0, 0, canvas.width, canvas.height)
})

//double click 
canvas.addEventListener('dblclick', ()=>{
    const randomBg = `hsl(${Math.random() * 360}, 80%, 90%)`
   canvas.style.backgroundColor = randomBg
})

canvas.addEventListener('contextmenu', (event)=>{
    event.preventDefault()

    brushColor = `hsl(${Math.random() * 360}, 80%, 90%)`
    
    const colors = ['#cfd0d3', '#ff0000', '#00ff00', '#0000ff', '#ffff00', '#ff00ff', '#00ffff']
    const randomColor = colors[Math.floor(Math.random() * colors.length)]
    alert(`Brush color changed to: ${brushColor}`)
})