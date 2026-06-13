function calcular() {

    let n1 = parseFloat(document.getElementById("num1").value);
    let n2 = parseFloat(document.getElementById("num2").value);

    let op = document.getElementById("operacao").value;

    let resultado;

    if(op == "+"){
        resultado = n1 + n2;
    }

    if(op == "-"){
        resultado = n1 - n2;
    }

    if(op == "*"){
        resultado = n1 * n2;
    }

    if(op == "/"){
        resultado = n1 / n2;
    }

    document.getElementById("resultado").innerHTML =
    "Resultado: " + resultado;
}