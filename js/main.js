(function ($) {
    "use strict";

    // Spinner
    var spinner = function () {
        setTimeout(function () {
            if ($('#spinner').length > 0) {
                $('#spinner').removeClass('show');
            }
        }, 1);
    };
    spinner(0);
    
    
    // Initiate the wowjs
    new WOW().init();


    // Fixed Navbar
    $(window).scroll(function () {
        if ($(this).scrollTop() > 300) {
            $('.sticky-top').addClass('shadow-sm').css('top', '0px');
        } else {
            $('.sticky-top').removeClass('shadow-sm').css('top', '-200px');
        }
    });
    
    
   // Back to top button
   $(window).scroll(function () {
    if ($(this).scrollTop() > 300) {
        $('.back-to-top').fadeIn('slow');
    } else {
        $('.back-to-top').fadeOut('slow');
    }
    });
    $('.back-to-top').click(function () {
        $('html, body').animate({scrollTop: 0}, 1500, 'easeInOutExpo');
        return false;
    });


    // Pricing-carousel
    $(".pricing-carousel").owlCarousel({
        autoplay: true,
        smartSpeed: 2000,
        center: false,
        dots: true,
        loop: true,
        margin: 25,
        nav : true,
        navText : [
            '<i class="bi bi-arrow-left"></i>',
            '<i class="bi bi-arrow-right"></i>'
        ],
        responsiveClass: true,
        responsive: {
            0:{
                items:1
            },
            576:{
                items:2
            },
            768:{
                items:2
            },
            992:{
                items:3
            },
            1200:{
                items:4
            }
        }
    });

    // Testimonial-carousel
    $(".testimonial-carousel").owlCarousel({
        autoplay: true,
        smartSpeed: 2000,
        center: false,
        dots: true,
        loop: true,
        margin: 25,
        nav : true,
        navText : [
            '<i class="bi bi-arrow-left"></i>',
            '<i class="bi bi-arrow-right"></i>'
        ],
        responsiveClass: true,
        responsive: {
            0:{
                items:1
            },
            576:{
                items:1
            },
            768:{
                items:1
            },
            992:{
                items:2
            },
            1200:{
                items:2
            }
        }
    });


    // Product Data
const products = {
    foundation: [
        {
            id: 1,
            name: "Foundation",
            description: "Basic Foundation",
            price: 100,
            ml: "N/A",
            icon: "fas fa-palette"
        },
        {
            id: 2,
            name: "Foundation",
            description: "75ml Premium Foundation",
            price: 1100,
            ml: "75ml",
            icon: "fas fa-palette"
        },
        {
            id: 3,
            name: "Foundation",
            description: "75ml Luxury Foundation",
            price: 1000,
            ml: "75ml",
            icon: "fas fa-palette"
        },
        {
            id: 4,
            name: "Foundation",
            description: "100ml Super Foundation",
            price: 1200,
            ml: "100ml",
            icon: "fas fa-palette"
        },
        {
            id: 5,
            name: "Foundation",
            description: "10ml Travel Size",
            price: 200,
            ml: "10ml",
            icon: "fas fa-palette"
        },
        {
            id: 6,
            name: "Foundation",
            description: "50ml Daily Use",
            price: 500,
            ml: "50ml",
            icon: "fas fa-palette"
        }
    ],
    blush: [
        {
            id: 7,
            name: "Blush",
            description: "Premium Blush",
            price: 800,
            ml: "Standard",
            icon: "fas fa-blush"
        },
        {
            id: 8,
            name: "Blush",
            description: "Luxury Blush",
            price: 900,
            ml: "Standard",
            icon: "fas fa-blush"
        },
        {
            id: 9,
            name: "Blush",
            description: "Professional Blush",
            price: 900,
            ml: "Standard",
            icon: "fas fa-blush"
        },
        {
            id: 10,
            name: "Blush",
            description: "Natural Blush",
            price: 850,
            ml: "Standard",
            icon: "fas fa-blush"
        },
        {
            id: 11,
            name: "Blush",
            description: "Mini Blush",
            price: 300,
            ml: "Mini",
            icon: "fas fa-blush"
        },
        {
            id: 12,
            name: "Concealer",
            description: "40ml Concealer",
            price: 500,
            ml: "40ml",
            icon: "fas fa-eye"
        }
    ]
};

// Cart Management
class CartManager {
    constructor() {
        this.cart = this.loadCart();
        this.updateCartCount();
    }
    
    // Load cart from localStorage
    loadCart() {
        const cartData = localStorage.getItem('jkCosmeticsCart');
        return cartData ? JSON.parse(cartData) : [];
    }
    
    // Save cart to localStorage
    saveCart() {
        localStorage.setItem('jkCosmeticsCart', JSON.stringify(this.cart));
    }
    
    // Add product to cart
    addToCart(product, quantity = 1) {
        const existingItem = this.cart.find(item => item.id === product.id);
        
        if (existingItem) {
            existingItem.quantity += quantity;
        } else {
            this.cart.push({
                ...product,
                quantity: quantity
            });
        }
        
        this.saveCart();
        this.updateCartCount();
        
        // Show notification
        this.showNotification(`${product.name} added to cart!`);
        
        return true;
    }
    
    // Remove product from cart
    removeFromCart(productId) {
        this.cart = this.cart.filter(item => item.id !== productId);
        this.saveCart();
        this.updateCartCount();
    }
    
    // Update quantity
    updateQuantity(productId, quantity) {
        const item = this.cart.find(item => item.id === productId);
        if (item) {
            if (quantity <= 0) {
                this.removeFromCart(productId);
            } else {
                item.quantity = quantity;
                this.saveCart();
            }
        }
        this.updateCartCount();
    }
    
    // Get total items count
    getTotalItems() {
        return this.cart.reduce((total, item) => total + item.quantity, 0);
    }
    
    // Get total price
    getTotalPrice() {
        return this.cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    }
    
    // Clear cart
    clearCart() {
        this.cart = [];
        this.saveCart();
        this.updateCartCount();
    }
    
    // Update cart count in UI
    updateCartCount() {
        const cartCountElements = document.querySelectorAll('.cart-count');
        const totalItems = this.getTotalItems();
        
        cartCountElements.forEach(element => {
            element.textContent = totalItems;
            element.style.display = totalItems > 0 ? 'flex' : 'none';
        });
    }
    
    // Show notification
    showNotification(message) {
        const toast = document.getElementById('toast');
        const toastMessage = document.getElementById('toastMessage');
        
        if (toast && toastMessage) {
            toastMessage.textContent = message;
            toast.style.display = 'flex';
            
            // Hide after 3 seconds
            setTimeout(() => {
                toast.style.display = 'none';
            }, 3000);
        }
    }
    
    // Check if product is in cart
    isInCart(productId) {
        return this.cart.some(item => item.id === productId);
    }
}

// Initialize Cart Manager
const cartManager = new CartManager();

// Product Rendering
class ProductRenderer {
    constructor() {
        this.renderFoundationProducts();
        this.renderBlushProducts();
    }
    
    createProductCard(product) {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.dataset.id = product.id;
        
        const isInCart = cartManager.isInCart(product.id);
        
        card.innerHTML = `
            <div class="product-img">
                <i class="${product.icon}"></i>
            </div>
            <div class="product-info">
                <h3 class="product-title">${product.name}</h3>
                <p class="product-desc">${product.description}</p>
                <div class="product-price">
                    Rs. ${product.price.toLocaleString()}
                    ${product.ml !== 'N/A' ? `<br><small>Size: ${product.ml}</small>` : ''}
                </div>
                <button class="add-to-cart ${isInCart ? 'added' : ''}" 
                        data-id="${product.id}">
                    <i class="fas ${isInCart ? 'fa-check' : 'fa-cart-plus'}"></i>
                    ${isInCart ? 'Added to Cart' : 'Add to Cart'}
                </button>
            </div>
        `;
        
        return card;
    }
    
    renderFoundationProducts() {
        const container = document.getElementById('foundationProducts');
        if (!container) return;
        
        container.innerHTML = '';
        products.foundation.forEach(product => {
            container.appendChild(this.createProductCard(product));
        });
        
        this.attachAddToCartEvents();
    }
    
    renderBlushProducts() {
        const container = document.getElementById('blushProducts');
        if (!container) return;
        
        container.innerHTML = '';
        products.blush.forEach(product => {
            container.appendChild(this.createProductCard(product));
        });
        
        this.attachAddToCartEvents();
    }
    
    attachAddToCartEvents() {
        document.querySelectorAll('.add-to-cart').forEach(button => {
            button.addEventListener('click', (e) => {
                const productId = parseInt(e.currentTarget.dataset.id);
                const allProducts = [...products.foundation, ...products.blush];
                const product = allProducts.find(p => p.id === productId);
                
                if (product) {
                    cartManager.addToCart(product);
                    
                    // Update button appearance
                    e.currentTarget.classList.add('added');
                    e.currentTarget.innerHTML = `
                        <i class="fas fa-check"></i> Added to Cart
                    `;
                    
                    // Reset button after 2 seconds
                    setTimeout(() => {
                        if (cartManager.isInCart(productId)) {
                            e.currentTarget.innerHTML = `
                                <i class="fas fa-check"></i> Added to Cart
                            `;
                        } else {
                            e.currentTarget.classList.remove('added');
                            e.currentTarget.innerHTML = `
                                <i class="fas fa-cart-plus"></i> Add to Cart
                            `;
                        }
                    }, 2000);
                }
            });
        });
    }
}

// Initialize when page loads
document.addEventListener('DOMContentLoaded', () => {
    new ProductRenderer();
});



    // Modal Video
    $(document).ready(function () {
        var $videoSrc;
        $('.btn-play').click(function () {
            $videoSrc = $(this).data("src");
        });
        console.log($videoSrc);

        $('#videoModal').on('shown.bs.modal', function (e) {
            $("#video").attr('src', $videoSrc + "?autoplay=1&amp;modestbranding=1&amp;showinfo=0");
        })

        $('#videoModal').on('hide.bs.modal', function (e) {
            $("#video").attr('src', $videoSrc);
        })
    });


    // Facts counter
    $('[data-toggle="counter-up"]').counterUp({
        delay: 5,
        time: 2000
    });


})(jQuery);

