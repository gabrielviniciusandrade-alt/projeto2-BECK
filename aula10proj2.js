const produtos = [
    {
        nome: "Chuteira Society",
        marca: "Adidas",
        preco: 220,
        qualidade: "Intermediária",
        estoque: "15 unidades",
        categoria: "Calçados",
        codigo: 9870
    },
    {
        nome: "Bola de Futebol de Campo",
        marca: "Nike",
        preco: 130,preco: 120.00,
        qualidade: "Residencial",
        estoque: "08 unidades",
        categoria: "Equipamentos",
        codigo: 6987
    },
    {
        nome: "Manguitos",
        marca: "Nike",
        preco: 50.00,
        qualidade: "Performance",
        estoque: "22 unidades",
        categoria: "Vestuário",
        codigo: 7890
    },
    {
        nome: "Tênis de Quadra",
        marca: "Mizuno",
        preco: 350.00,
        qualidade: "Profissional",
        estoque: "10 unidades",
        categoria: "Calçados",
        codigo: 6587
    },
    {
        nome: "Caneleiras",
        marca: "Penalty",
        preco: 45,
        qualidade: "Básica",
        estoque: "40 unidades",
        categoria: "Proteção",
        codigo: 7658
    },
    {
        nome: "Luvas de Goleiro",
        marca: "Reusch",
        preco: 110,
        qualidade: "Intermediária",
        estoque: "12 unidades",
        categoria: "Acessórios",
        codigo: 8765
    },
    {
        nome: "Bomba de Ar",
        marca: "Penalty",
        preco: 35,
        qualidade: "Padrão",
        estoque: "50 unidades",
        categoria: "Acessórios",
        codigo: 5678
    },
    {
        nome: "Bola de Vôlei Indoor",
        marca: "Mikasa",
        preco: 160,
        qualidade: "Premium",
        estoque: "18 unidades",
        categoria: "Equipamentos",
        codigo: 1432
    },
    {
        nome: "Joelheiras",
        marca: "Asics",
        preco: 85,
        qualidade: "Alta",
        estoque: "35 unidades",
        categoria: "Proteção",
        codigo: 2143
    },
    {
        nome: "Rede de Vôlei",
        marca: "Master Rede",
        preco: 120,
        qualidade: "Residencial",
        estoque: "08 unidades",
        categoria: "Equipamentos",
        codigo: 3214
    },
    {
        nome: "Manguitos",
        marca: "Nike",
        preco: 50,
        qualidade: "Performance",
        estoque: "22 unidades",
        categoria: "Vestuário",
        codigo: 4321
    },
    {
        nome: "Tênis de Quadra",
        marca: "Mizuno",
        preco: 350,
        qualidade: "Profissional",
        estoque: "10 unidades",
        categoria: "Calçados",
        codigo: 1234
    }
    ]
    
    const produtosJSON = JSON.stringify(produtos)
    console.log(produtosJSON)

    const fs = require("fs")
    fs.writeFileSync("produtos.json", produtosJSON)

    const produtosArquivo = require("./produtos.json")
    console.log(produtosArquivo)

    // Filtrar produtos
    console.log("##### Produtos filtrados por preco menor que 25")
    const filtro = produtos.filter((produto)=> produto.preco < 25)
    console.log(filtro)

    // Alterar todos os produtos
    console.log("##### Produtos com 15% de desconto: #####")
    const desconto = produtos.map((produto)=> {
    return {...produto, preco: produto.preco* 0.85}}
)
    console.log(desconto)

    // Encontrar um produto
    console.log("##### Produto encontrado pelo código #####")
    const encontrar = produtos.find((produto) => produto.codigo == 2143)
    console.log(encontrar)