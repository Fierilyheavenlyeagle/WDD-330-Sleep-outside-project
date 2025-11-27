import { getLocalStorage } from "./utils.mjs";

export async function setDataInsideSuccessPage() {
  const response = getLocalStorage("order");

  response.id = crypto.randomUUID().split("-")[0];

  localStorage.setItem("order", JSON.stringify(response));

  document.querySelector(".order-number").textContent = response.id;

  document.querySelector(".order-date").textContent = new Date().toISOString();

  document.querySelector(".name").textContent =
    `${response.fname} ${response.lname}`;

  document.querySelector(".address").textContent = `${response.street}`;

  document.querySelector(".tax").textContent = `$${response.tax}`;

  document.querySelector(".shipping").textContent = `$${response.shipping}`;

  document.querySelector(".total").textContent = `$${response.orderTotal}`;
}
