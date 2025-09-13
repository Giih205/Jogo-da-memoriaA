const tabuleiro = document.querySelector('.tabuleiro'); // seleciona o container do tabuleiro.
const btn = document.getElementById('embaralhar'); // seleciona o elemento pelo seu ID

btn. addEventListener('click', () => {
    const cartas = Array.from(tabuleiro.children); // pega todos os .cartao
    const embaralhadas = cartas
    .map(c => ({ sort: Math.random(), value: c })) // cria chave aleatoria
    .sort((a, b) => a.sort - b.sort)
    .map(c => c.value);

    embaralhadas.forEach(carta => tabuleiro.appendChild(carta)); // reposiona no DOM
});

