var menuList = ['Samosa','Roll','Pakora','Jalebi', 'Chana Chaat', 'Biryani', 'Cold Drink'];
var menuPrices = [30, 40, 10, 20, 150, 150, 80];

// We use one array of objects to keep track of name, price, and quantity
var cart = JSON.parse(localStorage.getItem('cart')) || [];
renderCart();
// Load Menu
var orderList = document.getElementById('orderList');
for (var i = 0; i < menuList.length; i++) {
    orderList.innerHTML += `
    <li>
        <span class="itemprice">${menuList[i]}</span>
        <div class="price-section">
            <span class="itemprice">Rs ${menuPrices[i]}</span>
            <button class="add-but" onclick="addItem(${i})">Add</button>
        </div>
    </li>`;
}

function addItem(index) {
    // Check if item is already in cart
    var existingItem = cart.find(item => item.name === menuList[index]);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            name: menuList[index],
            price: menuPrices[index],
            quantity: 1
        });
    }
    localStorage.setItem('cart', JSON.stringify(cart));
    renderCart();
}

function updateQuantity(index, change) {
    cart[index].quantity += change;
    

    // If quantity hits 0, remove the item
    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }
    localStorage.setItem('cart',JSON.stringify(cart))

    renderCart();
}

function renderCart() {
    var cartList = document.getElementById('cart-list');
    cartList.innerHTML = '';

    var totalAmount = 0;

    cart.forEach((item, index) => {
        var itemTotal = item.price * item.quantity;
        totalAmount += itemTotal;

        cartList.innerHTML += `
        <li>
            <div style="display:flex; flex-direction:column;">
                <span class="billprice">${item.name}</span>
                <span style="font-size:10px; color:var(--text-muted)">Rs ${item.price} each</span>
            </div>
            <div class="price-section">
                <button class="dlt-but" onclick="updateQuantity(${index}, -1)">-</button>
                <span style="min-width:20px; text-align:center;">${item.quantity}</span>
                <button class="dlt-but" style="color:var(--accent-beige); border-color:var(--glass-border);" onclick="updateQuantity(${index}, 1)">+</button>
                <span class="billprice" style="margin-left:10px;">Rs ${itemTotal}</span>
            </div>
        </li>`;
    });

    var totalHeading = document.getElementById('total-heading');
    totalHeading.innerHTML = 'Rs ' + totalAmount;
}

// Keep your original removeItem function if needed for a "Clear All" button
function removeItem(index) {
    cart.splice(index, 1);
    localStorage.setItem('cart',JSON.stringify(cart))
    renderCart();
}