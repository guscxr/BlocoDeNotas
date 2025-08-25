/* 
  ARQUIVO: script.js
  OBJETIVO: Controlar salvamento automático de anotações
  - Permanente -> localStorage (fica salvo mesmo fechando navegador)
  - Rascunho   -> sessionStorage (apaga ao fechar aba)
*/

// Seleção dos elementos
const campoPermanente = document.getElementById("anotacaoPermanente");
const campoRascunho = document.getElementById("anotacaoRascunho");
const btnApagarPermanente = document.getElementById("apagarPermanente");
const btnApagarRascunho = document.getElementById("apagarRascunho");
const btnExportar = document.getElementById("exportarTxt");
const contadorPermanente = document.getElementById("contadorPermanente");

// ---------- FUNÇÃO PARA ATUALIZAR CONTADOR ----------
function atualizarContador() {
  const qtd = campoPermanente.value.length;
  contadorPermanente.textContent = `${qtd} caractere${qtd !== 1 ? "s" : ""}`;
}

// ---------- 1) CARREGAR ANOTAÇÕES SALVAS AO INICIAR ----------
window.addEventListener("DOMContentLoaded", () => {
  campoPermanente.value = localStorage.getItem("anotacaoPermanente") || "";
  campoRascunho.value = sessionStorage.getItem("anotacaoRascunho") || "";
  atualizarContador(); // já mostra o contador ao abrir
});

// ---------- 2) SALVAR AUTOMATICAMENTE ENQUANTO DIGITA ----------
campoPermanente.addEventListener("input", () => {
  localStorage.setItem("anotacaoPermanente", campoPermanente.value);
  atualizarContador(); // atualiza contador em tempo real
});

campoRascunho.addEventListener("input", () => {
  sessionStorage.setItem("anotacaoRascunho", campoRascunho.value);
});

// ---------- 3) BOTÕES DE APAGAR ----------
btnApagarPermanente.addEventListener("click", () => {
  localStorage.removeItem("anotacaoPermanente");
  campoPermanente.value = "";
  atualizarContador(); // zera contador
});

btnApagarRascunho.addEventListener("click", () => {
  sessionStorage.removeItem("anotacaoRascunho");
  campoRascunho.value = "";
});

// ---------- 4) EXPORTAR ANOTAÇÃO PERMANENTE PARA .TXT ----------
btnExportar.addEventListener("click", () => {
  const texto = campoPermanente.value;
  if (!texto.trim()) {
    alert("Não há nada para exportar!");
    return;
  }
  
  // Cria um arquivo txt virtual
  const blob = new Blob([texto], { type: "text/plain" });
  const url = URL.createObjectURL(blob);

  // Cria um link temporário e força download
  const a = document.createElement("a");
  a.href = url;
  a.download = "Anotacao_Permanente.txt";
  a.click();

  // Libera memória
  URL.revokeObjectURL(url);
});
