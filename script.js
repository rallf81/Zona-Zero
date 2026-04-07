const produtos = [
  { nome: "Oversize Preta", preco: 80 },
  { nome: "Oversize Branca", preco: 80 },
  { nome: "Oversize Roxa", preco: 90 },
  { nome: "Camiseta ZZ Street", preco: 70 }
];

const lista = document.getElementById("lista");

produtos.forEach(produto => {
  const div = document.createElement("div");
  div.className = "produto";
  div.innerHTML = `${produto.nome} - R$${produto.preco}`;
  lista.appendChild(div);
});

function mostrarAleatorio() {
  const aleatorio = produtos[Math.floor(Math.random() * produtos.length)];
  document.getElementById("destaque").innerText =
    `${aleatorio.nome} - R$${aleatorio.preco}`;
}