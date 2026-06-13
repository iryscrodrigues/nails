// Aguarda o carregamento completo do HTML antes de executar o script
document.addEventListener("DOMContentLoaded", function() {
    let indexAtual = 0;
    
    const track = document.getElementById('track');
    const btnPrev = document.getElementById('btn-prev');
    const btnNext = document.getElementById('btn-next');
    const itens = document.querySelectorAll('.carrossel-item');
    const totalItens = itens.length;

    // Função responsável por mover os slides
    function mudarSlide(direcao) {
        // Define quantas fotos aparecem baseando-se no tamanho do ecrã (1 para mobile, 3 para PC)
        let itensPorVisualizacao = window.innerWidth <= 768 ? 1 : 3;
        let limiteMaximo = totalItens - itensPorVisualizacao;

        indexAtual += direcao;

        // Cria o efeito de loop infinito
        if (indexAtual < 0) {
            indexAtual = limiteMaximo;
        } else if (indexAtual > limiteMaximo) {
            indexAtual = 0;
        }

        // Calcula a percentagem de deslocamento do carrossel
        const deslocamento = indexAtual * (100 / itensPorVisualizacao);
        track.style.transform = `translateX(-${deslocamento}%)`;
    }

    // Adiciona os eventos de clique aos botões do carrossel
    btnPrev.addEventListener('click', () => mudarSlide(-1));
    btnNext.addEventListener('click', () => mudarSlide(1));

    // Reinicia a posição do carrossel caso o utilizador mude o tamanho da janela do navegador
    window.addEventListener('resize', () => {
        track.style.transform = 'translateX(0)';
        indexAtual = 0;
    });
});