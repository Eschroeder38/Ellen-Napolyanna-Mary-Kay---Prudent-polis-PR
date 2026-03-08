    // 1. Selecionamos TODOS os botões (querySelectorAll)
const botoes = document.querySelectorAll('.card-link');

// 2. Para cada botão da lista, vamos dar uma instrução
botoes.forEach(botao => {
    
    // Quando o mouse ENTRA (mouseenter)
    botao.addEventListener('mouseenter', () => {
        botao.style.backgroundColor = '#FCF6BA'; // Um dourado bem clarinho
        botao.style.transition = '0.3s';
    });

    // Quando o mouse SAI (mouseleave)
    botao.addEventListener('mouseleave', () => {
        // Se o botão for o "destaque" (rosa), ele volta pra rosa. Se não, volta pro branco.
        if (botao.classList.contains('destaque')) {
            botao.style.backgroundColor = '#ff85a2';
        } else {
            botao.style.backgroundColor = 'white';
        }
    });
});

