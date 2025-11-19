const container = document.getElementById("produtos");

async function carregarProdutos() {
  try {
    const response = await fetch("https://fakestoreapi.com/products");
    const produtos = await response.json();

    produtos.forEach(produto => {
      const card = document.createElement("div");
      card.classList.add("card");

      card.innerHTML = `
        <img src="${produto.image}" alt="${produto.title}">
        <h3>${produto.title}</h3>
        <p class="price">R$ ${produto.price.toFixed(2)}</p>
      `;

      container.appendChild(card);
    });

  } catch (erro) {
    console.log("Erro ao carregar produtos:", erro);
  }
}

carregarProdutos();
