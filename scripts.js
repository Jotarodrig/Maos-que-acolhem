const previaButton = document.getElementById('previa')
const proximoButton = document.getElementById('proximo')
const items = document.querySelectorAll('.item')
const pontos = document.querySelectorAll('.ponto')
const numeroIndicador = document.querySelector('.numeros')
const list = document.querySelector('.list')


let ativo = 0;
const total = items.length
let timer;


function update(direction){
document.querySelector('.item.ativo').classList.remove('ativo');
document.querySelector('.ponto.ativo').classList.remove('ativo');

    if(direction > 0) {
        ativo = ativo +1

        if(ativo === total){
            ativo = 0
        }
    }
    else if(direction < 0){
        ativo = ativo -1

        if(ativo < 0){
            ativo = total -1
        }
    }

   items[ativo].classList.add('ativo')
    pontos[ativo].classList.add('ativo')

    numeroIndicador.textContent = String(ativo + 1).padStart(2,'0')
}

     

timer = setInterval(() => {
     update(1)
 }, 5000);

function autoplay() {
    clearInterval(timer);
    timer = setInterval(() => update(+1), 5000)
}

previaButton.addEventListener('click', function ()  {
    update(-1)
})

proximoButton.addEventListener('click', function () {
    update(+1)
})


document.addEventListener("DOMContentLoaded", () => {
  const carregarComponente = async (seletor, arquivo) => {
    const elemento = document.querySelector(seletor);
    if (elemento) {
      try {
        const resposta = await fetch(arquivo);
        const html = await resposta.text();
        elemento.innerHTML = html;
      } catch (erro) {
        console.error(`Erro ao carregar ${arquivo}:`, erro);
      }
    }
  };

  carregarComponente("header", "components/header.html");
  carregarComponente("footer", "components/footer.html");
});

