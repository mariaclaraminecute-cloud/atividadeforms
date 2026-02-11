function validar() {
    const idade = document.getElementById("idade").value;
    const nivel = document.getElementById("nivel").value;
    const mensagem = document.getElementById("mensagem");
   
    if (idade >= 16 && nivel > 5) {
        mensagem.innerText = "Inscrição aceita. Categoria PRO!"
        mensagem.style.color = "#e51568";
        mensagem.style.fontWeight = "bold";

    }

    else if (idade >= 16 && nivel <= 5) {
        mensagem.innerText = "Inscrição aceita. Categoria INICIANTE!";
        mensagem.style.color = "#e51568";
        mensagem.style.fontWeight = "bold";

    }

    else {
        mensagem.innerText = "Inscrição negada. Idade mínima: 16 anos!";
        mensagem.style.color = "#ee7b7b";
        mensagem.style.fontWeight = "bold";
    }


}


function validar1() {

    const senha1 = document.getElementById("senha1").value;
    const senha2 = document.getElementById("senha2").value;
    const mensagem2 = document.getElementById ("mensagem2");
    

    if (senha1.length >= 8) {
        if (senha1 == senha2) {
            mensagem2.innerText = "Senha válida!";
            mensagem2.style.color = "#e51568";
            mensagem2.style.fontWeight = "bold";
        
        } else {
            mensagem2.innerText = "Senhas não coincidem.";
            mensagem2.style.color = "#ee7b7b";
            mensagem2.style.fontWeight = "bold";
        }
    }else{
            mensagem2.innerText = "Senha inválida.";
            mensagem2.style.color = "#ee7b7b";
            mensagem2.style.fontWeight = "bold";

        }

    
}


function validar2 () {
 const idade2 = document.getElementById("idade2").value;
 const estudante = document.getElementById ("estudante").value;
 const mensagem3 = document.getElementById("mensagem3");


 if (idade2 == "sim" || estudante == "sim"){
    mensagem3.innerText = "Desconto aplicado! Parabéns!"; 
     mensagem3.style.color = "#e51568";
     mensagem3.style.fontWeight = "bold";
 } else { 
    mensagem3.innerText = "Sem desconto.";
    mensagem3.style.color = "#ee7b7b";
    mensagem3.style.fontWeight = "bold";
 }
}

function validar3 () {

    const nome2 = document.getElementById ("nome2").value;
    const idade3 = document.getElementById ("idade3").value;
    const mensagem4 = document.getElementById ("mensagem4");
    
    if(nome2.length > 0 && idade3 > 0){
        mensagem4.innerText = "Sistema liberado!";
        mensagem4.style.color = "#e51568";
        mensagem4.style.fontWeight = "bold";
    } else if(nome2.length == 0) {
        mensagem4.innerText = "Campo nome vazio :(";
         mensagem4.style.color = "#ee7b7b";
         mensagem4.style.fontWeight = "bold";
    } else {
        mensagem4.innerText = "Idade inválida.";
         mensagem4.style.color = "#ee7b7b";
         mensagem4.style.fontWeight = "bold";
    }
}