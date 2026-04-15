let valorCompra = Number(prompt("Digite o valor da compra"));
let desconto = valorCompra * 2/100
let novoValor = valorCompra - desconto
let cashback = valorCompra * 0.02

if (isNaN(valorCompra)) {
    alert ("Você não digitou um número")
} else {
    if (valorCompra >= 150) {
        alert(`O valor do desconto foi de R$ ${desconto} e novo valor total da compra foi de é de R$ ${novoValor}`)

    } else {
        alert(`O valor da compra é de R$ ${valorCompra} e o cashback é de R$ ${cashback}`)
    }
}