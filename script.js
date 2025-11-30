const mensagens = [
  "Obrigada por fazer parte da nossa história!",
  "Cada peça carrega amor e dedicação 💕",
  "Feito com carinho, especialmente para você!",
  "O artesanato transforma fios em emoção."
];

function mostrarMensagem() {
  const aleatoria = mensagens[Math.floor(Math.random() * mensagens.length)];
  document.getElementById("mensagem").innerText = aleatoria;
}
