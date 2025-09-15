let numero = Math.floor(Math.random() * 100) + 1;
console.log(numero);

let numeroMaximoTentativas = 7;
let tentativasRestantes = numeroMaximoTentativas;

let inputPalpite = document.getElementById("palpite");
let mensagem = document.getElementById("mensagem");
let tentativasTexto = document.getElementById("tentativasRestantes");
let botaoChutar = document.getElementById("chutar");

tentativasTexto.textContent = `Tentativas restantes: ${tentativasRestantes}`;

botaoChutar.addEventListener("click", function() {
  let palpite = parseInt(inputPalpite.value);

  if (isNaN(palpite) || palpite < 1 || palpite > 100) {
    mensagem.textContent = "Digite um número válido entre 1 e 100.";
    return;
  }

  tentativasRestantes--;
  tentativasTexto.textContent = `Tentativas restantes: ${tentativasRestantes}`;

  if (palpite === numero) {
    mensagem.textContent = "Você acertou! Parabéns!";
    botaoChutar.disabled = true;
  } else if (palpite < numero) {
    mensagem.textContent = "O número secreto é maior!";
  } else {
    mensagem.textContent = "O número secreto é menor!";
  }

  if (tentativasRestantes === 0 && palpite !== numero) {
    mensagem.textContent = `Você perdeu! O número secreto era ${numero}.`;
    botaoChutar.disabled = true;
  }

  inputPalpite.value = "";
  inputPalpite.focus();
});