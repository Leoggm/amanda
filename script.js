const dataBase = new Date(2023, 7, 15, 8, 0, 0); // 15/08/2023 às 08:00

function formatarNumero(numero) {
  return numero.toLocaleString("pt-BR");
}

function calcularMeses(dataInicio, dataAtual) {
  let meses = (dataAtual.getFullYear() - dataInicio.getFullYear()) * 12;
  meses += dataAtual.getMonth() - dataInicio.getMonth();

  if (dataAtual.getDate() < dataInicio.getDate()) {
    meses--;
  }

  return Math.max(meses, 0);
}

function calcularAnos(dataInicio, dataAtual) {
  let anos = dataAtual.getFullYear() - dataInicio.getFullYear();

  const aindaNaoFez = 
    dataAtual.getMonth() < dataInicio.getMonth() ||
    (
      dataAtual.getMonth() === dataInicio.getMonth() &&
      dataAtual.getDate() < dataInicio.getDate()
    );

  if (aindaNaoFez) {
    anos--;
  }

  return Math.max(anos, 0);
}

function atualizarContador() {
  const agora = new Date();

  const diferencaMs = agora - dataBase;

  const totalSegundos = Math.floor(diferencaMs / 1000);
  const totalMinutos = Math.floor(totalSegundos / 60);
  const totalHoras = Math.floor(totalMinutos / 60);
  const totalDias = Math.floor(totalHoras / 24);
  const totalSemanas = Math.floor(totalDias / 7);
  const totalMeses = calcularMeses(dataBase, agora);
  const tempo = calcularTempoDetalhado(dataBase, agora);

  document.getElementById("segundos").textContent = formatarNumero(totalSegundos);
  document.getElementById("minutos").textContent = formatarNumero(totalMinutos);
  document.getElementById("horas").textContent = formatarNumero(totalHoras);
  document.getElementById("dias").textContent = formatarNumero(totalDias);
  document.getElementById("semanas").textContent = formatarNumero(totalSemanas);
  document.getElementById("meses").textContent = formatarNumero(totalMeses);
  document.getElementById("anos").textContent = 
  `${tempo.anos} anos, ${tempo.meses} meses e ${tempo.dias} dias`;
}

function calcularTempoDetalhado(inicio, agora) {
  let anos = agora.getFullYear() - inicio.getFullYear();
  let meses = agora.getMonth() - inicio.getMonth();
  let dias = agora.getDate() - inicio.getDate();

  if (dias < 0) {
    meses--;

    // pega dias do mês anterior
    const ultimoMes = new Date(agora.getFullYear(), agora.getMonth(), 0);
    dias += ultimoMes.getDate();
  }

  if (meses < 0) {
    anos--;
    meses += 12;
  }

  return { anos, meses, dias };
}
atualizarContador();
setInterval(atualizarContador, 1000);

function criarBeijinho() {
  const container = document.getElementById("beijinhos-container");

  const beijinho = document.createElement("div");
  beijinho.classList.add("beijinho");
  const emojis = ["😘", "❤️"];
  beijinho.innerHTML = emojis[Math.floor(Math.random() * emojis.length)];
  // posição aleatória horizontal
  beijinho.style.left = Math.random() * 100 + "vw";

  // tamanho aleatório (variação leve)
  const tamanho = 16 + Math.random() * 14;
  beijinho.style.fontSize = tamanho + "px";

  // duração aleatória (suave)
  const duracao = 6 + Math.random() * 6;
  beijinho.style.animationDuration = duracao + "s";

  container.appendChild(beijinho);

  // remove depois da animação
  setTimeout(() => {
    beijinho.remove();
  }, duracao * 1000);
}

// cria beijinhos em intervalo
setInterval(() => {
  // chance de aparecer (não polui demais)
  if (Math.random() < 0.7) {
    criarBeijinho();
  }
}, 800);