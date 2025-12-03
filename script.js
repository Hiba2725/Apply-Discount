let products = [
      { name: "oil", price: 500 },
      { name: "rice", price: 200 },
      { name: "sugar", price: 150 },
    ];

    function displayProducts() {
      const table = document.getElementById("productTable");
      table.innerHTML = ""; 
      products.forEach(product => {
        let row = `
          <tr>
            <td>${product.name}</td>
            <td>${product.price}</td>
          </tr>`;
        table.innerHTML += row;
      });
    }

    displayProducts();

    function addProduct() {
      const name = document.getElementById("productName").value.trim();
      const price = Number(document.getElementById("productPrice").value);

      if (name === "" || price <= 0) {
        alert("Please enter valid product details!");
        return;
      }

      products.push({ name, price });
      displayProducts();

      document.getElementById("productName").value = "";
      document.getElementById("productPrice").value = "";
    }

    function applyDiscount() {
      let found = false;

      products = products.map(product => {
        if (product.name.toLowerCase() === "oil") {
          product.price = product.price - (product.price * 0.10);
          found = true;
        }
        return product;
      });

      if (found) {
        alert("10% discount applied to 'oil'!");
      } else {
        alert("'oil' not found in product list!");
      }

      displayProducts();
    }