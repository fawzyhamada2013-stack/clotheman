let total = 0;

function addToCart(name, price){

    let li = document.createElement("li");
    li.innerText = name + " - " + price + " جنيه";

    document.getElementById("cartItems").appendChild(li);

    total += price;

    document.getElementById("total").innerText =
    "الإجمالي: " + total + " جنيه";
}