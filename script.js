function searchCustomer() {
  const searchValue = document.getElementById("searchInput").value.trim();
  const customers = JSON.parse(localStorage.getItem("customers")) || [];

  const customer = customers.find(
    c => c.id === searchValue || c.mobile === searchValue
  );

  const result = document.getElementById("result");

  if (!customer) {
    result.innerHTML = "<p style='color:red;'>Customer not found ❌</p>";
    return;
  }

  result.innerHTML = `
    <h3>👤 Customer Details</h3>
    <p><b>Name:</b> ${customer.name}</p>
    <p><b>Mobile:</b> ${customer.mobile}</p>

    <h4>👕 Shirt</h4>
    <p>Length: ${customer.shirt.length}</p>
    <p>Shoulder: ${customer.shirt.shoulder}</p>
    <p>Chest: ${customer.shirt.chest}</p>
    <p>Sleeve: ${customer.shirt.sl
