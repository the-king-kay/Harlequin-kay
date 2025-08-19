document.addEventListener('DOMContentLoaded', () => {
    const products = [
        { id: 1, name: 'Esprit Ruffle Shirt', price: 16.64, image: 'images/product-01.jpg', category: 'women' },
        { id: 2, name: 'Herschel supply', price: 35.31, image: 'images/product-02.jpg', category: 'women' },
        { id: 3, name: 'Only Check Trouser', price: 25.50, image: 'images/product-03.jpg', category: 'men' },
        { id: 4, name: 'Classic Trench Coat', price: 75.00, image: 'images/product-04.jpg', category: 'women' },
        { id: 5, name: 'Front Pocket Jumper', price: 34.75, image: 'images/product-05.jpg', category: 'women' },
        { id: 6, name: 'Vintage Inspired Classic', price: 93.20, image: 'images/product-06.jpg', category: 'watches' },
        { id: 7, name: 'Shirt in Stretch Cotton', price: 52.66, image: 'images/product-07.jpg', category: 'women' },
        { id: 8, name: 'Pieces Metallic Printed', price: 18.96, image: 'images/product-08.jpg', category: 'women' },
        { id: 9, name: 'Converse All Star Hi Plimsolls', price: 75.00, image: 'images/product-09.jpg', category: 'shoes' },
        { id: 10, name: 'Femme T-Shirt In Stripe', price: 25.85, image: 'images/product-10.jpg', category: 'women' },
        { id: 11, name: 'Herschel supply', price: 63.16, image: 'images/product-11.jpg', category: 'men' },
        { id: 12, name: 'Herschel supply', price: 63.15, image: 'images/product-12.jpg', category: 'men' },
        { id: 13, name: 'T-Shirt with Sleeve', price: 18.49, image: 'images/product-13.jpg', category: 'women' },
        { id: 14, name: 'Pretty Little Thing', price: 54.79, image: 'images/product-14.jpg', category: 'women' },
        { id: 15, name: 'Mini Silver Mesh Watch', price: 86.85, image: 'images/product-15.jpg', category: 'watches' },
        { id: 16, name: 'Square Neck Back', price: 29.64, image: 'images/product-16.jpg', category: 'women' }
    ];

    const productGrid = document.querySelector('.isotope-grid');

    function renderProducts(productsToRender) {
        if (!productGrid) return;
        productGrid.innerHTML = ''; // Clear existing products
        productsToRender.forEach(product => {
            const productHTML = `
                <div class="col-sm-6 col-md-4 col-lg-3 p-b-35 isotope-item ${product.category}" data-product-id="${product.id}">
                    <!-- Block2 -->
                    <div class="block2">
                        <div class="block2-pic hov-img0">
                            <img src="${product.image}" alt="IMG-PRODUCT">

                            <a href="#" class="block2-btn flex-c-m stext-103 cl2 size-102 bg0 bor2 hov-btn1 p-lr-15 trans-04 js-show-modal1">
                                Quick View
                            </a>
                        </div>

                        <div class="block2-txt flex-w flex-t p-t-14">
                            <div class="block2-txt-child1 flex-col-l ">
                                <a href="product-detail.html" class="stext-104 cl4 hov-cl1 trans-04 js-name-b2 p-b-6">
                                    ${product.name}
                                </a>

                                <span class="stext-105 cl3">
                                    $${product.price.toFixed(2)}
                                </span>
                            </div>

                            <div class="block2-txt-child2 flex-r p-t-3">
                                <a href="#" class="btn-addwish-b2 dis-block pos-relative js-addwish-b2">
                                    <img class="icon-heart1 dis-block trans-04" src="images/icons/icon-heart-01.png" alt="ICON">
                                    <img class="icon-heart2 dis-block trans-04 ab-t-l" src="images/icons/icon-heart-02.png" alt="ICON">
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            `;
            productGrid.insertAdjacentHTML('beforeend', productHTML);
        });
    }

    // --- Isotope Filtering ---
    let iso;
    function initializeIsotope() {
        if (productGrid && typeof Isotope !== 'undefined') {
            iso = new Isotope(productGrid, {
                itemSelector: '.isotope-item',
                layoutMode: 'fitRows'
            });

            const filterButtons = document.querySelector('.filter-tope-group');
            if (filterButtons) {
                filterButtons.addEventListener('click', (e) => {
                    const target = e.target;
                    if (target.matches('button')) {
                        const currentActive = filterButtons.querySelector('.how-active1');
                        if(currentActive) currentActive.classList.remove('how-active1');
                        target.classList.add('how-active1');

                        const filterValue = target.getAttribute('data-filter');
                        iso.arrange({ filter: filterValue });
                    }
                });
            }
        } else if (productGrid) {
            // If Isotope is not loaded, filtering will not work, but the page should not break.
            console.warn('Isotope library not found. Filtering will be disabled.');
        }
    }

    // --- Initial Page Load ---
    function initializePage() {
        renderProducts(products);
        updateCartUI();
        updateWishlistUI();
        initializeIsotope();
    }

    initializePage();


    // --- Modal Logic ---
    const modal = document.querySelector('.js-modal1');
    const modalOverlay = document.querySelector('.overlay-modal1');

    function showModal(product) {
        console.log('Showing modal for product:', JSON.stringify(product));
        if (!modal) return;
        const modalName = modal.querySelector('.js-name-detail');
        const modalPrice = modal.querySelector('.mtext-106.cl2');
        const modalImg = modal.querySelector('.wrap-pic-w img');

        if (modalName) modalName.textContent = product.name;
        if (modalPrice) modalPrice.textContent = `$${product.price.toFixed(2)}`;
        if (modalImg) modalImg.src = product.image;

        const addToCartButton = modal.querySelector('.js-addcart-detail');
        if (addToCartButton) addToCartButton.dataset.productId = product.id;

        modal.classList.add('show-modal1');
        console.log('Modal name after update:', modalName.textContent);
    }

    function hideModal() {
        if (modal) modal.classList.remove('show-modal1');
    }

    document.body.addEventListener('click', (e) => {
        const showModalButton = e.target.closest('.js-show-modal1');
        if (showModalButton) {
            e.preventDefault();
            const productElement = showModalButton.closest('.isotope-item');
            if (productElement) {
                const productId = parseInt(productElement.dataset.productId, 10);
                const product = products.find(p => p.id === productId);
                if (product) {
                    showModal(product);
                }
            }
        }

        if (e.target.closest('.js-hide-modal1') || e.target === modalOverlay) {
            hideModal();
        }
    });

    // --- Cart Logic ---
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    const cartIcon = document.querySelector('.js-show-cart');
    const cartPanel = document.querySelector('.header-cart-content');
    const cartItemsList = cartPanel ? cartPanel.querySelector('.header-cart-wrapitem') : null;
    const cartTotalEl = cartPanel ? cartPanel.querySelector('.header-cart-total') : null;

    function findProductById(id) {
        return products.find(p => p.id === id);
    }

    function saveCart() {
        localStorage.setItem('cart', JSON.stringify(cart));
    }

    function addToCart(productId, quantity = 1) {
        const existingItem = cart.find(item => item.id === productId);
        if (existingItem) {
            existingItem.quantity += quantity;
        } else {
            cart.push({ id: productId, quantity: quantity });
        }
        saveCart();
        updateCartUI();
    }

    function updateCartUI() {
        if (!cartItemsList || !cartTotalEl || !cartIcon) return;

        cartItemsList.innerHTML = '';

        let total = 0;
        let itemCount = 0;

        if (cart.length === 0) {
            cartItemsList.innerHTML = '<li class="header-cart-item">Your cart is empty.</li>';
        } else {
            cart.forEach(item => {
                const product = findProductById(item.id);
                if (product) {
                    const itemHTML = `
                        <li class="header-cart-item flex-w flex-t m-b-12">
                            <div class="header-cart-item-img">
                                <img src="${product.image}" alt="IMG">
                            </div>
                            <div class="header-cart-item-txt p-t-8">
                                <a href="#" class="header-cart-item-name m-b-18 hov-cl1 trans-04">
                                    ${product.name}
                                </a>
                                <span class="header-cart-item-info">
                                    ${item.quantity} x $${product.price.toFixed(2)}
                                </span>
                            </div>
                        </li>
                    `;
                    cartItemsList.insertAdjacentHTML('beforeend', itemHTML);
                    total += item.quantity * product.price;
                    itemCount += item.quantity;
                }
            });
        }

        cartTotalEl.textContent = `Total: $${total.toFixed(2)}`;
        cartIcon.dataset.notify = itemCount;
    }

    if (modal) {
        modal.addEventListener('click', (e) => {
            const addToCartButton = e.target.closest('.js-addcart-detail');
            if (addToCartButton) {
                e.preventDefault();
                const productId = parseInt(addToCartButton.dataset.productId, 10);
                const quantityInput = modal.querySelector('.num-product');
                const quantity = quantityInput ? parseInt(quantityInput.value, 10) : 1;

                addToCart(productId, quantity);

                const product = findProductById(productId);
                if (product && typeof swal === 'function') {
                    swal(product.name, "is added to cart!", "success");
                }

                hideModal();
            }
        });
    }

    // Also handle the slide-in cart panel display
    const cartPanelContainer = document.querySelector('.js-panel-cart');
    if (cartIcon && cartPanelContainer) {
        const hideCartButton = cartPanelContainer.querySelector('.js-hide-cart');
        const overlay = cartPanelContainer.querySelector('.s-full');

        cartIcon.addEventListener('click', () => {
            cartPanelContainer.classList.add('show-header-cart');
        });
        hideCartButton.addEventListener('click', () => {
            cartPanelContainer.classList.remove('show-header-cart');
        });
        overlay.addEventListener('click', () => {
            cartPanelContainer.classList.remove('show-header-cart');
        });
    }

    updateCartUI();

    // --- Wishlist Logic ---
    let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
    const wishlistIcon = document.querySelector('.zmdi-favorite-outline') ? document.querySelector('.zmdi-favorite-outline').closest('.icon-header-item') : null;

    function saveWishlist() {
        localStorage.setItem('wishlist', JSON.stringify(wishlist));
    }

    function updateWishlistUI() {
        if (wishlistIcon) {
            wishlistIcon.dataset.notify = wishlist.length;
        }

        document.querySelectorAll('.js-addwish-b2').forEach(button => {
            const productElement = button.closest('.isotope-item');
            if (productElement) {
                const productId = parseInt(productElement.dataset.productId, 10);
                if (wishlist.includes(productId)) {
                    button.classList.add('js-addedwish-b2');
                } else {
                    button.classList.remove('js-addedwish-b2');
                }
            }
        });
         // Also handle modal wishlist button
        const modalWishlistButton = modal ? modal.querySelector('.js-addwish-detail') : null;
        if (modalWishlistButton) {
            const addToCartButton = modal.querySelector('.js-addcart-detail');
            if (addToCartButton && addToCartButton.dataset.productId) {
                const productId = parseInt(addToCartButton.dataset.productId, 10);
                if (wishlist.includes(productId)) {
                    modalWishlistButton.classList.add('js-addedwish-detail');
                } else {
                    modalWishlistButton.classList.remove('js-addedwish-detail');
                }
            }
        }
    }

    function addToWishlist(productId) {
        const product = findProductById(productId);
        if (!product) return;

        if (!wishlist.includes(productId)) {
            wishlist.push(productId);
            if (typeof swal === 'function') {
                swal(product.name, "is added to wishlist!", "success");
            }
        } else {
            wishlist = wishlist.filter(id => id !== productId);
            if (typeof swal === 'function') {
                swal(product.name, "is removed from wishlist!", "info");
            }
        }
        saveWishlist();
        updateWishlistUI();
    }

    document.body.addEventListener('click', (e) => {
        const wishlistButton = e.target.closest('.js-addwish-b2');
        if (wishlistButton) {
            e.preventDefault();
            const productElement = wishlistButton.closest('.isotope-item');
            if (productElement && productElement.dataset.productId) {
                const productId = parseInt(productElement.dataset.productId, 10);
                addToWishlist(productId);
            }
        }

        const modalWishlistButton = e.target.closest('.js-addwish-detail');
        if (modalWishlistButton) {
            e.preventDefault();
            const addToCartButton = modal.querySelector('.js-addcart-detail');
            if (addToCartButton && addToCartButton.dataset.productId) {
                const productId = parseInt(addToCartButton.dataset.productId, 10);
                addToWishlist(productId);
            }
        }
    });

    updateWishlistUI();

    // --- Search Logic ---
    const searchInputs = document.querySelectorAll('input[name="search-product"], input[name="search"]');

    function handleSearch(e) {
        const searchTerm = e.target.value.toLowerCase();
        const filteredProducts = products.filter(product => {
            return product.name.toLowerCase().includes(searchTerm);
        });
        renderProducts(filteredProducts);

        if (iso) {
            iso.destroy();
        }
        initializeIsotope();
    }

    searchInputs.forEach(input => {
        // Use 'keyup' for real-time search, or 'change'/'search' for on-enter/on-blur search
        input.addEventListener('keyup', handleSearch);
    });

    // --- Search Panel and Modal UI ---
    const showSearchButton = document.querySelector('.js-show-search');
    const searchPanel = document.querySelector('.panel-search');
    if (showSearchButton && searchPanel) {
        showSearchButton.addEventListener('click', () => {
            searchPanel.classList.toggle('dis-none');
        });
    }

    const showHeaderSearchButton = document.querySelector('.js-show-modal-search');
    const hideHeaderSearchButton = document.querySelector('.js-hide-modal-search');
    const headerSearchModal = document.querySelector('.modal-search-header');
    if (showHeaderSearchButton && headerSearchModal) {
        showHeaderSearchButton.addEventListener('click', () => {
            headerSearchModal.classList.add('show-modal-search');
        });
    }
    if (hideHeaderSearchButton && headerSearchModal) {
        hideHeaderSearchButton.addEventListener('click', () => {
            headerSearchModal.classList.remove('show-modal-search');
        });
    }
});
