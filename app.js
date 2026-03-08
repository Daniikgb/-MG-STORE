/**
 * MG Store - HYPE / DYNAMIC LOGIC
 */

document.addEventListener('DOMContentLoaded', () => {

    // 1. POPULATE MARQUEE INFINITELY WITH CATALOG IMAGES
    const catalogImages = [
        "Screenshot 2026-03-07 194709.png", "Screenshot 2026-03-07 194721.png", "Screenshot 2026-03-07 194726.png",
        "Screenshot 2026-03-07 194826.png", "Screenshot 2026-03-07 194831.png", "Screenshot 2026-03-07 194837.png",
        "Screenshot 2026-03-07 194845.png", "Screenshot 2026-03-07 194851.png", "Screenshot 2026-03-07 194906.png",
        "Screenshot 2026-03-07 194912.png", "Screenshot 2026-03-07 194919.png", "Screenshot 2026-03-07 194924.png",
        "Screenshot 2026-03-07 194929.png", "Screenshot 2026-03-07 194934.png", "Screenshot 2026-03-07 194939.png",
        "Screenshot 2026-03-07 194944.png", "Screenshot 2026-03-07 194952.png"
    ];

    const generateMarqueeContent = (containerId, reverseOrder = false) => {
        const container = document.getElementById(containerId);
        if (!container) return;

        let imgHtml = '';
        let imgsToUse = reverseOrder ? [...catalogImages].reverse() : [...catalogImages];

        // Create enough images to ensure a loop (multiply the array)
        for (let i = 0; i < 4; i++) {
            imgsToUse.forEach(img => {
                // adding random sizing classes for more dynamic feel
                imgHtml += `<img src="catalogo/${img}" alt="iPhone">`;
            });
        }

        container.innerHTML = imgHtml + imgHtml; // Double it up to ensure seamless scrolling
    };

    generateMarqueeContent('mq-1', false);
    generateMarqueeContent('mq-2', true);
    generateMarqueeContent('mq-3', false);


    // 2. DYNAMIC FILTERS
    const filterBtns = document.querySelectorAll('.filter-btn');
    const productCards = document.querySelectorAll('.hype-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            productCards.forEach(card => {
                if (filterValue === 'all' || card.getAttribute('data-category') === filterValue) {
                    card.style.display = 'block';
                    setTimeout(() => { card.style.opacity = '1'; card.style.transform = 'scale(1)'; }, 10);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'scale(0.8)';
                    setTimeout(() => { card.style.display = 'none'; }, 400);
                }
            });
        });
    });

    // 3. SHOPPING CART LOGIC
    let cart = [];
    const cartDrawer = document.getElementById('cartDrawer');
    const cartToggle = document.getElementById('cartToggle');
    const cartClose = document.getElementById('cartClose');
    const cartItemsContainer = document.getElementById('cartItems');
    const cartCountBadge = document.querySelector('.cart-count');
    const cartTotalElement = document.getElementById('cartTotal');
    const finalizeBtn = document.getElementById('finalizeOrder');

    // Toggle Cart
    cartToggle.addEventListener('click', () => cartDrawer.classList.add('active'));
    cartClose.addEventListener('click', () => cartDrawer.classList.remove('active'));

    // Add to Cart
    const addBtns = document.querySelectorAll('.add-to-cart-btn');
    addBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const card = e.target.closest('.hype-card');
            const name = card.getAttribute('data-name');
            const price = card.getAttribute('data-price');
            const img = card.querySelector('.hype-img').src;

            const existingItem = cart.find(item => item.name === name);
            if (existingItem) {
                existingItem.quantity += 1;
            } else {
                cart.push({
                    id: Date.now(),
                    name: name,
                    price: price,
                    img: img,
                    quantity: 1
                });
            }

            updateCart();
            cartDrawer.classList.add('active');

            // Visual feedback
            const originalText = btn.innerText;
            btn.innerText = '¡AGREGADO! ✅';
            btn.style.background = '#white';
            btn.style.color = 'black';

            setTimeout(() => {
                btn.innerText = originalText;
                btn.style.background = 'transparent';
                btn.style.color = 'white';
            }, 1000);
        });
    });

    const updateCart = () => {
        // Update badge (total quantity)
        const totalQty = cart.reduce((acc, item) => acc + item.quantity, 0);
        cartCountBadge.innerText = totalQty;

        // Render items
        if (cart.length === 0) {
            cartItemsContainer.innerHTML = '<p class="empty-msg">Tu carrito está vacío.</p>';
            cartTotalElement.innerText = 'A consultar';
        } else {
            cartItemsContainer.innerHTML = cart.map((item, index) => `
                <div class="cart-item">
                    <img src="${item.img}" alt="${item.name}" class="cart-item-img">
                    <div class="cart-item-info">
                        <h4>${item.name}</h4>
                        <p>${item.price}</p>
                    </div>
                    <div class="cart-controls">
                        <button class="qty-btn" onclick="updateQuantity(${index}, 1)">+</button>
                        <span class="item-qty">${item.quantity}</span>
                        <button class="qty-btn" onclick="updateQuantity(${index}, -1)">-</button>
                    </div>
                    <button class="remove-item" onclick="removeFromCart(${index})">&times;</button>
                </div>
            `).join('');
            cartTotalElement.innerText = 'A consultar';
        }
    };

    window.updateQuantity = (index, delta) => {
        cart[index].quantity += delta;
        if (cart[index].quantity < 1) {
            removeFromCart(index);
        } else {
            updateCart();
        }
    };

    window.removeFromCart = (index) => {
        cart.splice(index, 1);
        updateCart();
    };

    // Finalize Order (WhatsApp)
    finalizeBtn.addEventListener('click', () => {
        if (cart.length === 0) {
            alert('El carrito está vacío.');
            return;
        }

        let message = "¡Hola! Quisiera realizar un pedido de los siguientes equipos:\n\n";
        cart.forEach((item, index) => {
            message += `${index + 1}. *${item.name}* x${item.quantity} - (${item.price})\n`;
        });
        message += "\n¿Me podrían confirmar disponibilidad y precios finales? Gracias.";

        const phone = "595992327104"; // Número principal verificado
        const encodedUrl = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
        window.open(encodedUrl, '_blank');
    });

});
