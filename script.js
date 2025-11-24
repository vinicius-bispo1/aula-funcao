// Função simples sem parâmetros
function nome() {
  // Exibe informações fixas no console
  console.log("Vini");
  console.log("25");
  console.log("Salvador");
}

// Chamada da função 'nome'
nome();

// Função com parâmetros
function info(nome, idade, cidade) {
  // Exibe cada valor recebido
  console.log(nome);
  console.log(idade);
  console.log(cidade);

  // Exibe tudo em uma linha
  console.log(nome, idade, cidade);
}

// Chamada passando valores como argumentos
info("Thiago", "25", "Rio de Janeiro");

// Guarda o que o usuário digitou no prompt
let meuNome = prompt("digite seu nome");

// Função que recebe um nome e mostra no console usando template string
function mostrarNome(nome) {
  console.log(`Ola ${nome}`);
}

// Chama a função passando o nome digitado pelo usuário
mostrarNome(meuNome);

// Função que retorna a soma de dois números
function soma(n1, n2) {
  return n1 + n2; // retorno
}
// Exibe o retorno da função soma
console.log(soma(20, 5));

// Arrow Function atribuída a uma constante
const dia = () => {
  console.log("vini");
};

// Aqui, console.log(dia()) exibe o retorno da função (que é undefined)
console.log(dia());

// Aqui só executa a função (mostra "vini" no console)
dia();

// Função que troca o texto de um elemento com id="titulo"
function mudarTexto() {
  const titulo = document.getElementById("titulo");

  // Forma reduzida usando operador ternário
  // Se o texto for "O texto mudou!" → troca para "Boa noite!"
  // Caso contrário → troca para "O texto mudou!"
  titulo.textContent =
    titulo.textContent === "O texto mudou!" ? "Boa noite!" : "O texto mudou!";
}

// Função ativada quando o usuário digita no input
function mostrarNome() {
  // Captura o valor digitado no input
  const valor = document.getElementById("nome").value;

  // Exibe o valor dentro de um elemento com id="resultado"
  document.getElementById("resultado").textContent = "Olá " + valor;
}

// Adiciona evento de input (quando digita) no campo de texto
document.getElementById("nome").addEventListener("input", mostrarNome);

// Função chamada quando o mouse entra na caixa
function entrar() {
  document.getElementById("caixa").style.background = "lightgreen";
}

// Função chamada quando o mouse sai da caixa
function sair() {
  document.getElementById("caixa").style.background = "lightblue";
}
