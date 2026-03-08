 let nome = document.getElementById("nome");
 let email = document.getElementById("email");
 let senha = document.getElementById("senha");
 let birthday = document.getElementById("birthday");
 let genero = document.getElementsByName("genero");
 let btn = document.getElementsByTagName("button")[0];
 let input = document.getElementsByTagName('input')
 btn.addEventListener('click', formButton)

 function formButton() {
     if (nome.value.length == 0 || email.value.length == 0 || senha.value.length == 0 || birthday.value.length == 0 || genero[0].checked == 0) {
         alert("[ERRO] Preencha correntamente dos os dados do formuário!!")
     } else {}
 }