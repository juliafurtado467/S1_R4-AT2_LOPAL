let valorCompra = Number(prompt('Digite o valor da compra'));
let desconto = valorCompra*2/100;
let novoValor = valorCompra - desconto;
let cashback = valorCompra*2/100

if (isNaN(valorCompra)) {
   alert("Por favor, digite um número válido.")
   
} else {
    if (valorCompra >= 150) {
    alert(`o valor de desconto foi de R$ ${desconto} e o novo valor total da compra é de R$ ${novoValor}`)
    
} else {
    alert(`O valor da compra é de R$ ${valorCompra} e o cashback é de R$ ${cashback}`)
}
}
    

