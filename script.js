function saveCustomer() {
  let customer = {
    id: cid.value,
    name: name.value,
    mobile: mobile.value,

    shirt: {
      length: s_length.value,
      shoulder: shoulder.value,
      chest: chest.value,
      sleeve: sleeve.value,
      cuff: cuff.value,
      collar: collar.value
    },

    pant: {
      length: p_length.value,
      waist: waist.value,
      hip: hip.value,
      thigh: thigh.value,
      knee: knee.value,
      bottom: bottom.value
    }
  };

  if(customer.id=="" || customer.name=="" || customer.mobile=="") {
    alert("Please fill basic details");
    return;
  }

  localStorage.setItem(customer.id, JSON.stringify(customer));
  localStorage.setItem(customer.mobile, JSON.stringify(customer));

  alert("Customer saved successfully 💖");
}

function searchCustomer() {
  let key = search.value;
  let data = localStorage.getItem(key);

  if(data == null) {
    result.innerHTML = "❌ No customer found";
  } else {
    let c = JSON.parse(data);

    result.innerHTML = `
    <h4>👤 Customer Details</h4>
    <b>Name:</b> ${c.name}<br>
    <b>Mobile:</b> ${c.mobile}<br><br>

    <h4>👔 Shirt</h4>
    Length: ${c.shirt.length}<br>
    Shoulder: ${c.shirt.shoulder}<br>
    Chest: ${c.shirt.chest}<br>
    Sleeve: ${c.shirt.sleeve}<br>
    Cuff: ${c.shirt.cuff}<br>
    Collar: ${c.shirt.collar}<br><br>

    <h4>👖 Pant</h4>
    Length: ${c.pant.length}<br>
    Waist: ${c.pant.waist}<br>
    Hip: ${c.pant.hip}<br>
    Thigh: ${c.pant.thigh}<br>
    Knee: ${c.pant.knee}<br>
    Bottom: ${c.pant.bottom}
    `;
  }
}
