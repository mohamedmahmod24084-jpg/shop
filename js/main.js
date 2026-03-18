   
let selectedSize = 'M';
let currentQuantity = 1;
let productPrice = 32.00; 
let cartItems = JSON.parse(localStorage.getItem('cart')) || [];


function updateTotalPrice() {
    const totalPriceElement = document.getElementById('totalPrice');
    const total = (productPrice * currentQuantity).toFixed(2);
    totalPriceElement.textContent = `$${total}`;
    
    
    const orderTotalElement = document.getElementById('orderTotal');
    if (orderTotalElement) {
        orderTotalElement.textContent = `$${total}`;
    }
    
    
    const priceBreakdownElement = document.getElementById('priceBreakdown');
    if (priceBreakdownElement) {
        priceBreakdownElement.textContent = `$${productPrice} × ${currentQuantity} = $${total}`;
    }
}

function changeImage(imageSrc, element) {
    document.getElementById('mainProductImage').src = imageSrc;
    
    document.querySelectorAll('.thumbnail-item').forEach(item => {
        item.classList.remove('active');
    });
    
    element.classList.add('active');
}


function openLightbox(imageSrc) {
    alert('Lightbox feature - Clicked image: ' + imageSrc);
}

// Select size
function selectSize(size, element) {
    selectedSize = size;
    
    document.querySelectorAll('.size-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    
    element.classList.add('active');
    
    showNotification(`Size ${size} selected - ${productPrice} each`, 'info');
    
    
    updateTotalPrice();
}

function updateQuantity(action) {
    const quantityInput = document.getElementById('quantity');
    currentQuantity = parseInt(quantityInput.value);
    
    if (action === 'increase' && currentQuantity < 10) {
        currentQuantity++;
    } else if (action === 'decrease' && currentQuantity > 1) {
        currentQuantity--;
    }
    
    quantityInput.value = currentQuantity;
    
    
    updateTotalPrice();
    
    
    const total = (productPrice * currentQuantity).toFixed(2);
    showNotification(`Total: $${total}`, 'info');
}

function addToCart() {
    const totalPrice = (productPrice * currentQuantity).toFixed(2);
    
    const product = {
        id: Date.now(),
        name: 'Men\'s Fashion T-shirt',
        price: productPrice,
        size: selectedSize,
        quantity: currentQuantity,
        totalPrice: totalPrice, 
        image: 'images/f1.jpg'
    };

    cartItems.push(product);
    localStorage.setItem('cart', JSON.stringify(cartItems));
    
    showNotification(`✓ Added to cart! ${currentQuantity} x ${selectedSize} - Total: $${totalPrice}`, 'success');
    
    updateCartCount();
    
    
}

function quickAdd(productName, price) {
    const totalPrice = price; 
    
    const product = {
        id: Date.now(),
        name: productName,
        price: price,
        size: 'M',
        quantity: 1,
        totalPrice: totalPrice,
        image: 'images/f1.jpg'
    };

    cartItems.push(product);
    localStorage.setItem('cart', JSON.stringify(cartItems));
    
    showNotification(`✓ ${productName} added to cart! - $${totalPrice}`, 'success');
    updateCartCount();
}


function showNotification(message, type = 'success') {
    const toast = document.getElementById('notificationToast');
    const messageSpan = document.getElementById('notificationMessage');
    
    messageSpan.textContent = message;
    
    if (type === 'success') {
        toast.style.background = '#28a745';
    } else if (type === 'info') {
        toast.style.background = '#17a2b8';
    } else if (type === 'warning') {
        toast.style.background = '#ffc107';
        toast.style.color = '#333';
    }
    
    toast.classList.add('show');
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 2000);
}

// Update cart count
function updateCartCount() {
    const cartCount = cartItems.length;
    console.log('Cart items:', cartCount);
    
    const cartCountElement = document.getElementById('cartCount');
    if (cartCountElement) {
        cartCountElement.textContent = cartCount;
    }
    
    
    updateCartTotal();
}

function updateCartTotal() {
    const cartTotal = cartItems.reduce((total, item) => {
        return total + (item.price * item.quantity);
    }, 0);
    
    console.log('Cart total:', cartTotal.toFixed(2));
    
    // تحديث المجموع الكلي في الصفحة إذا كان موجوداً
    const cartTotalElement = document.getElementById('cartTotalAmount');
    if (cartTotalElement) {
        cartTotalElement.textContent = `$${cartTotal.toFixed(2)}`;
    }
}


document.addEventListener('DOMContentLoaded', function() {
    updateCartCount();
    updateTotalPrice(); // تحديث المجموع الكلي عند تحميل الصفحة
    
    
    document.addEventListener('keydown', function(e) {
        if (e.key === '+' || e.key === '=') {
            e.preventDefault();
            updateQuantity('increase');
        } else if (e.key === '-' || e.key === '_') {
            e.preventDefault();
            updateQuantity('decrease');
        }
    });
    
    
    const quantityInput = document.getElementById('quantity');
    if (quantityInput) {
        quantityInput.addEventListener('change', function() {
            let value = parseInt(this.value);
            if (isNaN(value) || value < 1) {
                this.value = 1;
            } else if (value > 10) {
                this.value = 10;
            }
            currentQuantity = parseInt(this.value);
            updateTotalPrice();
        });
    }
});



// Check stock
function checkStock(size) {
    const stock = {
        'XS': 5,
        'S': 8,
        'M': 12,
        'L': 7,
        'XL': 3,
        'XXL': 2
    };
    
    if (stock[size] > 0) {
        showNotification(`${stock[size]} items available in size ${size} - Price: $${productPrice} each`, 'info');
        return true;
    } else {
        showNotification(`Sorry, size ${size} is out of stock`, 'warning');
        return false;
    }
}


function printDetails() {
    window.print();
}

// Zoom image on hover
document.addEventListener('DOMContentLoaded', function() {
    const mainImage = document.getElementById('mainProductImage');
    
    if (mainImage) {
        mainImage.addEventListener('mousemove', function(e) {
            const { left, top, width, height } = this.getBoundingClientRect();
            const x = (e.clientX - left) / width * 100;
            const y = (e.clientY - top) / height * 100;
            
            this.style.transformOrigin = `${x}% ${y}%`;
            this.style.transform = 'scale(1.5)';
        });
        
        mainImage.addEventListener('mouseleave', function() {
            this.style.transformOrigin = 'center center';
            this.style.transform = 'scale(1)';
        });
    }
});

// دالة لتغيير سعر المنتج (إذا كان هناك منتجات مختلفة)
function setProductPrice(price) {
    productPrice = price;
    updateTotalPrice();
}