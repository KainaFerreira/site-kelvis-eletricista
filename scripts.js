let formulario = document.querySelector(".formulario-atendimento")
let mascara = document.querySelector(".mascara-form")

function cliquenobotao(){
    formulario.style.left = "1100px"
    mascara.style.visibility = "visible"
}

function sumirform(){
    formulario.style.left = "-320px"
    formulario.style.visibility = "hidden"
}