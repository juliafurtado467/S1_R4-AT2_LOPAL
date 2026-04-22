let senha = prompt("Cadastre uma senha");
let confiSenha = prompt("Confirme sua senha");

if (senha === confiSenha) {
    alert("Acesso permitido");
} else {
    alert("Senha incorreta");
}