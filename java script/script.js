let altura = Number (prompt ("Digite a altura em metros:"));

if (isNaN(altura)) {
    alert("Digite um número válido.")
} else {
    if (altura >= 1.40) {
        alert("Você pode entrar no brinquedo.")
    } else {
        alert("Você não pode entrar no brinquedo.")
    }
    
}