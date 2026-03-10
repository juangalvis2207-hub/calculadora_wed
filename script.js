document.querySelector('button').addEventListener("click", calcularIMC);

function calcularIMC() {

    const peso = parseFloat( document.getElementById('pesoImc').value);
    const altura = parseFloat( document.getElementById('alturaImc').value);

    const resultadoImc =peso /(altura*altura);

    alert('resultado es:'+resultadoImc);

    let categoria = '';
    if (resultadoImc < 18.5) {
        categoria = 'Bajo peso';
    }else if (resultadoImc < 25){
        categoria = 'Peso Normal';
    }else if (resultadoImc < 30){
        categoria = 'sobrepeso';
    }else{
        categoria = 'Obesidad';
    }

    document.getElementById('valorImc').textContent = resultadoImc;
    document.getElementById('categoriaImc').textContent = categoria;
    document.getElementById('resultadosImc').style.display = 'block';

}
