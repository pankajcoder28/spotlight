
var main = document.querySelector('main')

main.addEventListener('mousemove',(dets)=>{
    main.style.setProperty("--x",dets.x +"px")
    main.style.setProperty("--y",dets.y +"px")
})