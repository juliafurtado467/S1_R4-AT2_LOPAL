let numero = Number(prompt("Digite um número inteiro"));

if (isNaN(numero)) {
    alert ("Você não digitou um número ");
} else {

    if (numero %2 == 0) {
        alert(`O número é par`)
    } else {
        alert(`Número impar`)
        
    }
    
}
