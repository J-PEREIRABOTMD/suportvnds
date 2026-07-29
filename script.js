let quantidadeCarrinho = 0;

const botoesComprar = document.querySelectorAll('.btn-comprar');
const contadorElemento = document.getElementById('cart-count');

botoesComprar.forEach((botao) => {
    botao.addEventListener('click', () => {
        quantidadeCarrinho++;
        contadorElemento.innerText = quantidadeCarrinho;
        alert('🛍️ Item adicionado ao seu carrinho!');
    });
});