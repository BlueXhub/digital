let cart = [];

function addToCart(name, price, link){
  cart.push({name, price, link});
  updateCart();
}

function updateCart(){
  const box = document.getElementById("cartItems");
  const total = document.getElementById("total");

  if(cart.length === 0){
    box.innerHTML = "Cart is empty";
    total.innerHTML = "Total: $0";
    return;
  }

  let sum = 0;

  box.innerHTML = cart.map((c,i)=>{
    sum += c.price;
    return `${c.name} - $${c.price}`;
  }).join("<br>");

  total.innerHTML = "Total: $" + sum;
}

function checkout(){
  if(cart.length === 0){
    alert("Cart is empty");
    return;
  }

  // Open each product purchase link
  cart.forEach(item=>{
    if(item.link && item.link !== "#"){
      window.open(item.link, "_blank");
    }
  });

  cart = [];
  updateCart();
}