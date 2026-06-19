// 1. A lista começa vazia
let galeria = [];

const formulario = document.getElementById('meuFormulario');
const colecao = document.getElementById('colecao'); 

// 2. Este evento roda AUTOMATICAMENTE assim que a página carrega
window.addEventListener('DOMContentLoaded', function() {
    // Busca os dados salvos no LocalStorage
    galeria = JSON.parse(localStorage.getItem('galeria')) || [];
    
    // Desenha todos os cards salvos na tela
    galeria.forEach(item => renderizarCards(item));
});

formulario.addEventListener('submit', function(evento){
    evento.preventDefault();

    const novo = {
        titulo: document.getElementById('titulo').value,
        imagem: document.getElementById('imagem').value,
        texto: document.getElementById('paragrafo').value
    };
    
    galeria.push(novo);
    localStorage.setItem('galeria', JSON.stringify(galeria));
    
    renderizarCards(novo);
    formulario.reset(); 
});

function renderizarCards(perfis){
    const novoCard = `
    <div class="card"> 
        <div class="letras">
            <h3>${perfis.titulo}</h3>
            <p>${perfis.texto}</p>
        </div>
        <div class="img">
            <img src="${perfis.imagem}" alt="${perfis.titulo}"/>
        </div>
    </div>
    `;

    colecao.innerHTML += novoCard;
}

// Seu código do suco de fruta
function fazerFruta(fruta){
    const resultado = "Suco de "+ fruta;
    return resultado;
}
const meuCopo = fazerFruta('banana');
console.log(meuCopo);
