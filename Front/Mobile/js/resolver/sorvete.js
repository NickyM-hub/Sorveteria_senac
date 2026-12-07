// PRODUTOS DE TESTE
// Futuramente serão recebidos do banco de dados.

const produtos = [
    {
        id: 1,
        nome: "Sorvete de Chocolate",
        descricao: "Delicioso sorvete de chocolate.",
        preco: 9.50,
        imagem: "imagens/sorvete-chocolate.png",
        categoria: "sorvete"
    },

    {
        id: 2,
        nome: "Sorvete de Morango",
        descricao: "Sorvete cremoso com sabor de morango.",
        preco: 9.50,
        imagem: "imagens/sorvete-morango.png",
        categoria: "sorvete"
    },

    {
        id: 3,
        nome: "Sorvete de Baunilha",
        descricao: "Clássico sorvete de baunilha.",
        preco: 9.50,
        imagem: "imagens/sorvete-baunilha.png",
        categoria: "sorvete"
    },

    {
        id: 4,
        nome: "Sundae de Chocolate",
        descricao: "Sorvete com cobertura de chocolate.",
        preco: 14.90,
        imagem: "imagens/sundae-chocolate.png",
        categoria: "sundae"
    }
];


// FORMATAR PREÇO
function formatarPreco(valor) {
    return valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}


// CRIAR CARD DO PRODUTO
function criarCard(produto) {

    const artigo = document.createElement("article");
    artigo.classList.add("card-produto");

    const imagem = document.createElement("img");
    imagem.src = produto.imagem;
    imagem.alt = produto.nome;

    const nome = document.createElement("h3");
    nome.textContent = produto.nome;

    const descricao = document.createElement("p");
    descricao.textContent = produto.descricao;

    const preco = document.createElement("strong");
    preco.textContent = formatarPreco(produto.preco);

    const botao = document.createElement("button");
    botao.type = "button";
    botao.textContent = "Ver produto";

    botao.addEventListener("click", function () {

        window.location.href =
            `produto.html?id=${produto.id}`;

    });

    artigo.appendChild(imagem);
    artigo.appendChild(nome);
    artigo.appendChild(descricao);
    artigo.appendChild(preco);
    artigo.appendChild(botao);

    return artigo;
}


// MOSTRAR PRODUTOS NA TELA
function carregarProdutos() {

    const listaSorvetes =
        document.getElementById("listaSorvetes");

    const listaSundaes =
        document.getElementById("listaSundaes");

    produtos.forEach(function (produto) {

        const card = criarCard(produto);

        if (produto.categoria === "sorvete") {
            listaSorvetes.appendChild(card);
        }

        if (produto.categoria === "sundae") {
            listaSundaes.appendChild(card);
        }

    });

}


// INICIAR
carregarProdutos();