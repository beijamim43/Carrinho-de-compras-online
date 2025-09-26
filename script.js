document.addEventListener('DOMContentLoaded', () => {

    const produtosDisponiveis = [
        { codigo: 1, nome: 'Notebook Gamer', preco: 4500.00 },
        { codigo: 2, nome: 'Mouse sem Fio', preco: 120.50 },
        { codigo: 3, nome: 'Teclado Mecânico', preco: 350.00 },
        { codigo: 4, nome: 'Monitor 4K', preco: 1800.75 },
        { codigo: 5, nome: 'Headset 7.1', preco: 550.00 }
    ];

    let carrinhoDeCompras = [];

    const loginContainer = document.getElementById('login-container');
    const usernameInput = document.getElementById('username');
    const passwordInput = document.getElementById('password');
    const loginBtn = document.getElementById('login-btn');
    const loginFeedback = document.getElementById('login-feedback');

    const storeContainer = document.getElementById('store-container');
    const userDisplay = document.getElementById('user-display');

    const searchInput = document.getElementById('search-input');
    const searchBtn = document.getElementById('search-btn');

    const productListDiv = document.getElementById('product-list');
    const cartItemsDiv = document.getElementById('cart-items');
    const cartTotalSpan = document.getElementById('cart-total');

    const checkoutBtn = document.getElementById('checkout-btn');
    const orderSummarySection = document.getElementById('order-summary-section');
    const orderSummaryDiv = document.getElementById('order-summary');

    function realizarLogin() {
        const username = usernameInput.value;
        const password = passwordInput.value;

        if (username === 'teste' && password === 'teste') {
            loginContainer.classList.add('hidden');
            storeContainer.classList.remove('hidden');
            userDisplay.textContent = username;
            exibirProdutos(produtosDisponiveis);
        } else {
            loginFeedback.textContent = 'Usuário ou senha inválidos.';
        }
    }

    function buscarProduto() {
        const termoBusca = searchInput.value.toLowerCase();
        const produtosFiltrados = produtosDisponiveis.filter(produto =>
            produto.nome.toLowerCase().includes(termoBusca)
        );
        exibirProdutos(produtosFiltrados);
    }

    function exibirProdutos(produtos) {
        productListDiv.innerHTML = ''; // Limpa a lista antes de exibir
        if (produtos.length === 0) {
            productListDiv.innerHTML = '<p>Nenhum produto encontrado.</p>';
            return;
        }

        produtos.forEach(produto => {
            const produtoDiv = document.createElement('div');
            produtoDiv.className = 'product-item';
            produtoDiv.innerHTML = `
                <div class="item-info">
                    <strong>${produto.nome}</strong> - R$ ${produto.preco.toFixed(2)}
                </div>
                <button onclick="adicionarAoCarrinho(${produto.codigo})">Adicionar</button>
            `;
            productListDiv.appendChild(produtoDiv);
        });
    }

    window.adicionarAoCarrinho = function(codigoProduto) {
        const produtoSelecionado = produtosDisponiveis.find(p => p.codigo === codigoProduto);
        const itemNoCarrinho = carrinhoDeCompras.find(item => item.codigo === codigoProduto);

        if (itemNoCarrinho) {
            itemNoCarrinho.quantidade++;
        } else {
            carrinhoDeCompras.push({ ...produtoSelecionado, quantidade: 1 });
        }
        listarCarrinho();
    }

    window.removerDoCarrinho = function(codigoProduto) {
        carrinhoDeCompras = carrinhoDeCompras.filter(item => item.codigo !== codigoProduto);
        listarCarrinho();
    }

    function listarCarrinho() {
        cartItemsDiv.innerHTML = '';
        let total = 0;

        if (carrinhoDeCompras.length === 0) {
            cartItemsDiv.innerHTML = '<p>Seu carrinho está vazio.</p>';
        } else {
            carrinhoDeCompras.forEach(item => {
                const itemDiv = document.createElement('div');
                itemDiv.className = 'cart-item';
                const valorTotalItem = item.preco * item.quantidade;
                total += valorTotalItem;

                itemDiv.innerHTML = `
                    <div class="item-info">
                        ${item.nome} (Qtd: ${item.quantidade}) - R$ ${valorTotalItem.toFixed(2)}
                    </div>
                    <button onclick="removerDoCarrinho(${item.codigo})">Remover</button>
                `;
                cartItemsDiv.appendChild(itemDiv);
            });
        }
        cartTotalSpan.textContent = `R$ ${total.toFixed(2)}`;
    }

    function finalizarCompra() {
        if (carrinhoDeCompras.length === 0) {
            alert('Seu carrinho está vazio!');
            return;
        }

        let resumoHTML = '<h3>Obrigado por sua compra!</h3><ul>';
        let totalFinal = 0;

        carrinhoDeCompras.forEach(item => {
            const totalItem = item.preco * item.quantidade;
            resumoHTML += `<li>${item.nome} (x${item.quantidade}) - R$ ${totalItem.toFixed(2)}</li>`;
            totalFinal += totalItem;
        });

        resumoHTML += `</ul><p><strong>Total Final: R$ ${totalFinal.toFixed(2)}</strong></p>`;

        orderSummaryDiv.innerHTML = resumoHTML;
        orderSummarySection.classList.remove('hidden');

        carrinhoDeCompras = [];
        listarCarrinho();
    }


    loginBtn.addEventListener('click', realizarLogin);
    searchBtn.addEventListener('click', buscarProduto);
    checkoutBtn.addEventListener('click', finalizarCompra);
});