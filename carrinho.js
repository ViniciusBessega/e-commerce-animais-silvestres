document.addEventListener('DOMContentLoaded', function() {
    const cartList = document.getElementById('cart-list');
    const totalPriceElement = document.getElementById('total-price');
    const clearCart = document.getElementById('clear-cart')

    //Carrega o carrinho em LocalStorage
    let cart = JSON.parse(localStorage.getItem('cart')) || [];

    //Função para exivir os produtos no carrinho
    function displayCart() {
        cartList.innerHTML = '';
        let totalPrice = 0;

        cart.forEach(product => {
            const productDiv = document.createElement('div');
            productDiv.className = 'product';
            productDiv.innerHTML = `
                <img src="${product.imagem}" alt="${product.nome}">
                <h3>${product.nome}</h3>
                <p>${product.descricao}</p>
                <p><strong>R$${product.preco.toFixed(2)}</strong></p>
            `;
            cartList.appendChild(productDiv);

            //Atualiza o preço
            totalPrice += product.preco;
        });

        totalPriceElement.textContent = totalPrice.toFixed(2);
    }

     // Função para limpar o carrinho
     function clearCartFunction() {
        localStorage.removeItem('cart');
        cart = []; 
        displayCart(); 
    }

    clearCart.addEventListener('click', clearCartFunction)

    displayCart();
});