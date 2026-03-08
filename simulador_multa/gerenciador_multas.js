 let velocidade = document.getElementById("multas");
let placa_numero = document.getElementById("placa__carro");
let btn = document.getElementsByTagName('button')[0]
let res = document.getElementsByClassName('res')[0]
 
btn.addEventListener('click', gerenciador_multas)
 
function gerenciador_multas() {

    if (velocidade.value.length === 0 || placa_numero.value.length === 0) {
        alert('[ERRo], preencha dos os campos e tente novamente!!!!!!!!!!!!')
    } else {
        let multas = Number(velocidade.value);
        let placa = Number(placa_numero.value)
        
        if (multas >= 1 && multas < 40) {
            //velocidade boa
            res.innerHTML = `
            <p>
             Senhor(a), sua velocidade é de ${multas} km/h <br> sua velocidade está Abaixo.
            </p>

            <p class="abaixo">
             Velocidade muito abaixo.
            </p>

            `

        } else if (multas >= 40 && multas < 80) {
            //Velocidade Normal
            res.innerHTML = `
             <p>
             Senhor(a), sua velocidade é de ${multas} km/h <br> sua velocidade está normal.
             </p>

             <p class="certo">
             Velocidade normal.
             </p>
            `;
        } else {
            //Velocidade alta
            res.innerHTML = `
            <p>
             Senhor(a), sua velocidade é de ${multas} km/h <br> sua velocidade está Muito alto.
            </p>
            <p class="multa">
            O senhor foi multado, por excesso de velocidade
            </p>

            `;
        }
       
    }
    
}


 