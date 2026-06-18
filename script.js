const form = document.getElementById('formImc');
const inputPeso = document.getElementById('peso');
const inputAltura = document.getElementById('altura');
const divResultado = document.getElementById('resultado');

function calcularIMC(peso, altura) {
    return peso / (altura * altura);
}

function classificarIMC(imc) {
    if (imc < 17) return { texto: 'Muito abaixo do peso', cor: '#854d0e' };
    if (imc < 18.5) return { texto: 'Abaixo do peso', cor: '#b45309' };
    if (imc < 25) return { texto: 'Peso normal', cor: '#166534' };
    if (imc < 30) return { texto: 'Acima do peso', cor: '#ca8a04' };
    if (imc < 35) return { texto: 'Obesidade I', cor: '#d97706' };
    if (imc < 40) return { texto: 'Obesidade II (severa)', cor: '#dc2626' };
    return { texto: 'Obesidade III (mórbida)', cor: '#991b1b' };
}

form.addEventListener('submit', (e) => {
    e.preventDefault();

    const peso = Number(inputPeso.value.replace(',', '.'));
    const altura = Number(inputAltura.value.replace(',', '.'));

    if (!peso || !altura || peso <= 0 || altura <= 0) {
        divResultado.textContent = 'Digite valores válidos para peso e altura!';
        divResultado.style.backgroundColor = '#fef2f2';
        divResultado.style.color = '#dc2626';
        divResultado.style.borderColor = '#fecaca';
        return;
    }

    const imc = calcularIMC(peso, altura).toFixed(2);
    const { texto, cor } = classificarIMC(imc);

    divResultado.innerHTML = `IMC: <strong>${imc}</strong><br> Classificação: <strong>${texto}</strong>`;
    divResultado.style.backgroundColor = cor + '15';
    divResultado.style.color = cor;
    divResultado.style.borderColor = cor + '40';
});