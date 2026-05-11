// Global variables
var total = 0;
var orderList = document.getElementById('order-list');
var totalPriceDisplay = document.getElementById('total-price');

// Function to add item to the order
function addItem(name, price) {
    // 1. Create a new list item element
    var listItem = document.createElement('li');
    
    // 2. Set the text for the item
    listItem.innerHTML = name + " - ₱" + price;
    
    // 3. Add it to the list in HTML
    orderList.appendChild(listItem);
    
    // 4. Update the running total
    total = total + price;
    
    // 5. Update the display
    totalPriceDisplay.innerHTML = total;
}

// Function to clear the order
function clearOrder() {
    orderList.innerHTML = "";
    total = 0;
    totalPriceDisplay.innerHTML = total;
}