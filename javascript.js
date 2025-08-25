let modeBtn = document.querySelector("#mode")
let body = document.querySelector("body")
let knob = document.querySelector(".toggle")

let changeMode = () => {
  body.classList.toggle("dark")
  knob.classList.toggle("moveRight")

}

modeBtn.addEventListener("click" , changeMode)
