let operandoa;
let operandob;
let operandoc;
let operacion;
let resultado;

function init() {
    resultado = document.getElementById("resultado");
    let reset = document.getElementById("reset");
    let suma = document.getElementById("suma");
    let resta = document.getElementById("resta");
    let multiplicacion = document.getElementById("multiplicacion");
    let division = document.getElementById("division");
    let uno = document.getElementById("uno");
    let dos = document.getElementById("dos");
    let tres = document.getElementById("tres");
    let cuatro = document.getElementById("cuatro");
    let cinco = document.getElementById("cinco");
    let seis = document.getElementById("seis");
    let siete = document.getElementById("siete");
    let ocho = document.getElementById("ocho");
    let nueve = document.getElementById("nueve");
    let cero = document.getElementById("cero");
    let igual = document.getElementById("igual");
    //calculadora cientifica
    let porcentaje = document.getElementById("porcentaje");
    let raiz = document.getElementById("raiz");
    let cuadrado = document.getElementById("cuadrado");



    uno.onclick = function(e) { resultado.textContent += "1"; }
    dos.onclick = function(e) { resultado.textContent += "2"; }
    tres.onclick = function(e) { resultado.textContent += "3"; }
    cuatro.onclick = function(e) { resultado.textContent += "4"; }
    cinco.onclick = function(e) { resultado.textContent += "5"; }
    seis.onclick = function(e) { resultado.textContent += "6"; }
    siete.onclick = function(e) { resultado.textContent += "7"; }
    ocho.onclick = function(e) { resultado.textContent += "8"; }
    nueve.onclick = function(e) { resultado.textContent += "9"; }
    cero.onclick = function(e) { resultado.textContent += "0"; }

    reset.onclick = function(e) { resetear(); }

    suma.onclick = function(e) {
        operandoa = resultado.textContent;
        operacion = "+";
        limpiar();
    }
    resta.onclick = function(e) {
        operandoa = resultado.textContent;
        operacion = "-";
        limpiar();
    }
    multiplicacion.onclick = function(e) {
        operandoa = resultado.textContent;
        operacion = "*";
        limpiar();
    }
    division.onclick = function(e) {
        operandoa = resultado.textContent;
        operacion = "/";
        limpiar();
    }
    porcentaje.onclick = function(e) {
    operandob = resultado.textContent;
    resultado.textContent = parseFloat(operandoa) * (parseFloat(operandob) / 100);
    }
    raiz.onclick = function(e) {
        resultado.textContent = Math.sqrt(parseFloat(resultado.textContent));
    }
    cuadrado.onclick = function(e) {
        let num = parseFloat(resultado.textContent);
        resultado.textContent = num * num;
    }
    igual.onclick = function(e) {
        operandob = resultado.textContent;
        resolver();
    }
    
}

function limpiar() {
    resultado.textContent = "";
}

function resetear() {
    operandoa = "";
    operandob = "";
    operacion = "";
    resultado.textContent = "";
}

function resolver() {
    let res = 0;
    switch(operacion) {
        case "+":
            res = parseFloat(operandoa) + parseFloat(operandob);
            break;
        case "-":
            res = parseFloat(operandoa) - parseFloat(operandob);
            break;
        case "*":
            res = parseFloat(operandoa) * parseFloat(operandob);
            break;
        case "/":
            if (parseFloat(operandob) === 0) {
                resultado.textContent = "Error";
                return;
            }
            res = parseFloat(operandoa) / parseFloat(operandob);
            break;
    }
    resultado.textContent = res;
}