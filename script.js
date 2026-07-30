// Array para guardar os itens do carrinho
let carrinho = [];

// Seleciona os elementos do HTML
const contadorElemento = document.getElementById('cart-count');
const modalCarrinho = document.getElementById('modal-carrinho');
const modalPix = document.getElementById('modal-pix');
const listaCarrinho = document.getElementById('lista-carrinho');
const totalCarrinhoElemento = document.getElementById('total-carrinho');

// 1. Função chamada ao clicar em "Adicionar ao Carrinho"
function adicionarAoCarrinho(nome, preco) {
    carrinho.push({ nome, preco });
    atualizarCarrinho();
    alert(`🛍️ ${nome} foi adicionado ao seu carrinho!`);
}

// 2. Atualiza a contagem do topo, a lista do carrinho e o valor total
function atualizarCarrinho() {
    // Atualiza o contador do topo
    contadorElemento.innerText = carrinho.length;
    
    // Limpa a lista para redesenhar
    listaCarrinho.innerHTML = '';
    
    let total = 0;
    
    // Percorre todos os produtos salvos no carrinho
    carrinho.forEach((item) => {
        total += item.preco;
        
        const li = document.createElement('li');
        li.style.padding = '8px 0';
        li.style.borderBottom = '1px solid #eee';
        li.innerText = `${item.nome} - R$ ${item.preco.toFixed(2)}`;
        
        listaCarrinho.appendChild(li);
    });
    
    // Atualiza o valor total formatado
    totalCarrinhoElemento.innerText = total.toFixed(2);
}

// 3. Funções para abrir e fechar a janela do Carrinho
function abrirCarrinho() {
    modalCarrinho.style.display = 'block';
}

function fecharCarrinho() {
    modalCarrinho.style.display = 'none';
}

// 4. Ir para a tela do Pix
function irParaPagamento() {
    if (carrinho.length === 0) {
        alert("Seu carrinho está vazio! Adicione algum produto antes.");
        return;
    }
    
    // Fecha o carrinho e abre o Pix
    fecharCarrinho();
    
    // Exemplo de código Copia e Cola estático
    const chavePixExemplo = "00020126580014br.gov.bcb.pix0136suachavepixaqui";
    
    // Atualiza o QR Code com base na chave
    document.getElementById('img-qrcode').src = `https://api.qrserver.com/v1/create-qr-code/?data=${chavePixExemplo}`;
    document.getElementById('pix-copia-cola').value = chavePixExemplo;
    
    modalPix.style.display = 'block';
}

// 5. Funções da tela do Pix
function fecharPix() {
    modalPix.style.display = 'none';
}

function copiarPix() {
    const inputPix = document.getElementById('pix-copia-cola');
    inputPix.select();
    document.execCommand('copy');
    alert('📋 Código Pix copiado com sucesso!');
}