let storage = [];
let subtotal = 0;


  const target = document.getElementById('printedrecpt');
  const hideBtn = document.getElementById('Transaction');
  const showBtn = document.getElementById('purchase');
  target.style.visibility = 'hidden';

  showBtn.addEventListener('click', () => {
    target.style.visibility = 'visible';
    updateTime();
  });

  hideBtn.addEventListener('click', () => {
    target.style.visibility = 'hidden';
  });

function addProduct() {
    const saveproduct= document.getElementById('createproduct').value.trim();

    if (!saveproduct) {
        alert("Enter a product name");
        return;
    }
    storage.push({
        name: saveproduct,
        price: null
    });
      
    updateAdmin();
    document.getElementById("createproduct").value = "";
}

function updateAdmin() {

    const select =
        document.getElementById("products");

    select.innerHTML = "";

    storage.forEach((product, index) => {

        const option =
            document.createElement("option");

        option.value = index;
        option.textContent = product.name;

        select.appendChild(option);
    });
}

function addPrice(){
  const index = document.getElementById("products").value;

  const saveprice = parseFloat(document.getElementById('prdct$').value);

    
      if (isNaN(saveprice) || saveprice < 0){
        alert("please enter a valid price");
        return;
    }
    storage[index].saveprice = saveprice;

    updateCheckout();

    document.getElementById("prdct$").value = "";
}

function updateCheckout() {

    const select =
        document.getElementById("productlist");

    select.innerHTML = "";

    storage.forEach((product, index) => {

        if (product.saveprice !== null) {

            const option =
                document.createElement("option");

            option.value = index;

            option.textContent =
                `${product.name} $${product.saveprice.toFixed(2)}/unit`;

            select.appendChild(option);
        }
    });
}

function newpurchase(){
  subtotal = 0;

document.querySelector('#printedrecpt tbody').innerHTML = "";
updateTotals()
}

function addToCart() {

    const productIndex = document.getElementById("products").value;

        if (productIndex === "") {
        alert("No product selected");
        return;
    }

    const product = storage[productIndex];

        const unitsinput = parseInt(document.getElementById("units").value);

        if (unitsinput <= 0 || isNaN(unitsinput)) {
        alert("Invalid unit amount");
        return;
        }
        const lineTotal = product.saveprice * unitsinput;

    subtotal += lineTotal;

    const tbody = document.querySelector('#printedrecpt tbody');

    const row = document.createElement("tr");

    row.innerHTML = `
        <td>${product.name}</td>
        <td>${product.saveprice.toFixed(2)}</td>
        <td>${unitsinput}</td>
        <td>${lineTotal.toFixed(2)}</td>
    `;

    tbody.appendChild(row);

    updateTotals();
}
    

function updateTotals() {

    const tax = subtotal * 0.05;

    const grandTotal = subtotal + tax;

    document.getElementById("subtotal").textContent = subtotal.toFixed(2);

    document.getElementById("tax").textContent = tax.toFixed(2);

    document.getElementById("grandtotal").textContent = grandTotal.toFixed(2);
}

  function updateTime() {
    let d = new Date();

    console.log("Updating time:", d);

    document.getElementById("datenow").textContent =
        "Date: " +
        d.toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
            year: "numeric"
        });

    document.getElementById("timenow").textContent =
        "Time: " +
        d.toLocaleTimeString("en-US", {
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit"
        });
}
const display = document.getElementById('units');
const numButtons = document.querySelectorAll('.num-but');
const del = document.getElementById('del');


 numButtons.forEach(button => {
      button.addEventListener('click', () => {
        
        display.value = button.textContent;
      });
  });