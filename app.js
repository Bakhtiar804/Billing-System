var menuList = ['Samosa','Roll','Pakora','Jalebi','Chana Chaat','Biryani','Cold Drink']
var menuPrices = [30,40,10,20,150,150,80]



var cart = [];
var priceList = [];

for (var i = 0; i < menuList.length ; i++){

    var orderList = document.getElementById('orderList')

    orderList.innerHTML += `<li>${menuList[i]}
    <div id="flex">
    <button id="Add-button" onclick="addItem(${i})" >Add</button>
</div></li>
    `

}


function addItem(index){

   
 cart.push( menuList[index])
   priceList.push(menuPrices[index])

   myCart()
}

function myCart(){



var cartHeading  = document.getElementById('cart-heading')
   cartHeading.innerHTML = `Your Cart`

    var cartItems = document.getElementById('items')
    var cartPrices = document.getElementById('prices')


      cartItems.innerHTML = `Items`
      cartPrices.innerHTML = `prices`



   var cartList = document.getElementById('cart-list')
   cartList.innerHTML = '';

   for(var i = 0 ; i < cart.length ; i++){

   cartList.innerHTML += `<div id="myList"><li >${cart[i]} </li>
   <div id="dsip-flex"><li><button id="dlt-button" onclick="removeItem(${i})">Remove</button></li></div>
   <li>${priceList[i]} </li>
   </div>`

   }

   var totalAmount = 0 ;

for(var i = 0 ; i < priceList.length ;i++){

    totalAmount += priceList[i]
}

var totalHeding = document.getElementById('total-heading')
totalHeding.innerHTML = 'Total Amount    :  Rs  ' + totalAmount


}


function removeItem(index){

    cart.splice(index,1)
    priceList.splice(index,1)

   

    myCart()

    

}