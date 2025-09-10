document.addEventListener('DOMContentLoaded', function(){
    const botaoDeAcessibilidade = document.getElementById('botao-acessibilidade');
    const opcoesDeAcessibilidade = document.getElementById('opcoes-acessibilidade');

    botaoDeAcessibilidade.addEventListener('click', function (){
        botaoDeAcessibilidade.classList.toggle('rotacao-botao');
        opcoesDeAcessibilidade.classList.toggle('apresenta-lista');

        const botaoSelecionado = botaoDeAcessibilidade.getAttribute('aria-expanded') === 'true';
        botaoDeAcessibilidade.setAttribute('aria-expanded', !botaoSelecionado);
    });

    const aumentaFonteBotao = document.getElementById('aumentar-fonte');
    const diminuiFonteBotao = document.getElementById('diminuir-fonte');
    const alternaContraste = document.getElementById('alterna-contraste');

    let tamanhoAtualFonte = 1;

    const TAMANHO_MINIMO = 0.8;
    const TAMANHO_MAXIMO = 2;

    aumentaFonteBotao.addEventListener('click', function(){
        if(tamanhoAtualFonte < TAMANHO_MAXIMO){
            tamanhoAtualFonte += 0.1;
            tamanhoAtualFonte = Math.round(tamanhoAtualFonte * 10) / 10; // arredonda para 1 casa decimal
            document.body.style.fontSize = `${tamanhoAtualFonte}rem`;
        }
    });

    diminuiFonteBotao.addEventListener('click', function(){
        if(tamanhoAtualFonte > TAMANHO_MINIMO){
            tamanhoAtualFonte -= 0.1;
            tamanhoAtualFonte = Math.round(tamanhoAtualFonte * 10) / 10;
            document.body.style.fontSize = `${tamanhoAtualFonte}rem`;
        }
    });

    alternaContraste.addEventListener('click', function(){
        document.body.classList.toggle('alto-contraste');
    });

});

// Atualize os seletores caso tenha mudado os ids das seções para o site do Senna
ScrollReveal().reveal('#inicio', { delay: 500 });
ScrollReveal().reveal('#sobre', { delay: 500 });
ScrollReveal().reveal('#galeria', { delay: 500 });
ScrollReveal().reveal('#contato', { delay: 500 });
