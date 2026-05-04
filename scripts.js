

class Parquimetro {
  constructor(valor) {
    this.valor = valor;
  }

  calcular() {

    if (this.valor < 1) {
      return { mensagem: "Valor insuficiente!" };
    }

    let tempo = 0;
    let valorUsado = 0;

    if (this.valor >= 3) {
      tempo = 120;
      valorUsado = 3;
    } else if (this.valor >= 1.75) {
      tempo = 60;
      valorUsado = 1.75;
    } else {
      tempo = 30;
      valorUsado = 1;
    }

    let troco = this.valor - valorUsado;

    return {
      tempo: tempo,
      troco: troco.toFixed(2)
    };
  }
}

function calcular() {
  let valorInput = document.getElementById("valor").value;

  let valor = parseFloat(valorInput);

  let tela = document.getElementById("resultado");

  if (isNaN(valor)) {
    tela.innerText = "Digite um valor válido!";
    return;
  }

  let p = new Parquimetro(valor);

  let resultado = p.calcular();

  if (resultado.mensagem) {
    tela.innerText = resultado.mensagem;
  } else {
    tela.innerText =
      `Tempo: ${resultado.tempo} min | Troco: R$ ${resultado.troco}`;
  }
}