let link = document.querySelectorAll(".menu a");

function menu() {
  link.forEach((item) => {
    item.classList.remove('active')
  });
    
    this.classList.add('active')
     
}

link.forEach(item => {
    item.addEventListener('click' , menu)
})


function pesquisa(){
    let icon = document.getElementById("icon-search");
    let search = document.getElementsByClassName("search-icon")[0];
    let input = document.getElementById("pesquisar");
    icon.addEventListener('click', () => {
        search.classList.toggle('ativo')
    })
}

 pesquisa()