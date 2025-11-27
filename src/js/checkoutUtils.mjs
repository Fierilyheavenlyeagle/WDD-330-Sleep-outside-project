const baseURL = import.meta.env.VITE_SERVER_URL;

import { setLocalStorage } from "./utils.mjs";

export async function calculateCheckoutprices(dataSource) {
  const totalPrice = dataSource.reduce(
    (acc, item) => acc + Number(item.FinalPrice),
    0,
  );

  const tax = totalPrice * 0.06;

  const quantity = dataSource.length;

  let shipping = 0;

  if (quantity === 0) {
    shipping = 0;
  } else if (quantity === 1) {
    shipping = 12;
  } else [(shipping = quantity * 2 - 2 + 12)];

  const total = shipping + totalPrice + tax;

  document.querySelector(".shipping").textContent = shipping;

  document.querySelector(".subtotal").textContent = totalPrice.toFixed(2);

  document.querySelector(".tax").textContent = tax.toFixed(2);

  document.querySelector(".total").textContent = total.toFixed(2);
}

function findResponse(res) {
  if (res) {
    return res;
  } else {
    throw { name: "servicesError", message: res };
  }
}

export async function setDataInsideServer(form, cart, total, shipping, tax) {
  form.addEventListener("submit", async function (e) {
    e.preventDefault();

    const validityResponse = document.querySelector(".form").checkValidity();

    if (validityResponse) {
      const formData = new FormData(form);
      const data = Object.fromEntries(formData);

      let result = [];

      cart.forEach((obj) => {
        const found = result.find((item) => item.Id === obj.Id);

        if (found) {
          found.quantity++;
        } else {
          result.push({ ...obj, quantity: 1 });
        }
      });

      const items = result.map((product) => ({
        id: product.Id,
        name: product.Name,
        price: Number(product.FinalPrice),
        quantity: product.quantity,
      }));

      const payLoad = {
        orderDate: new Date().toISOString(),
        ...data,
        items,
        orderTotal: String(total),
        shipping: Number(shipping),
        tax: String(tax),
      };

      try {
        const response = await fetch(`${baseURL}checkout`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(payLoad),
        });

        const responseJson = await response.json();

        const responseResult = await findResponse(responseJson);

        console.log("Server response:", responseResult);

        setLocalStorage("order", payLoad);

        window.location.href = "/checkout/successBuy.html";
      } catch (error) {
        console.error("Error in sending data", error);
        alert("There were a problem in sending data");
      }
    }
  });
}
