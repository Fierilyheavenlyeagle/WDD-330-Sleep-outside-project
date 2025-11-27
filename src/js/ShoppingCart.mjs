import { renderListWithTemplate } from "./utils.mjs";

function cartItemTemplate(item) {
  return `<li class="cart-card divider">
    <a href="#" class="cart-card__image">
      <img src="${item.Image ? "/" + item.Image : item.Images.PrimaryMedium}" alt="${item.Name}" />
    </a>
    <a href="#">
      <h2 class="card__name">${item.Name}</h2>
    </a>
    <p class="cart-card__color">${item.Colors?.[0]?.ColorName || "No color"}</p>
    <p class="cart-card__quantity">${item.quantity}</p>
    <p class="cart-card__price">$${item.FinalPrice}</p>
  </li>`;
}

export default class ProductsBought {
  constructor(dataSource, cartListElement) {
    this.dataSource = dataSource;
    this.cartListElement = cartListElement;
  }

  init() {
    const cartList = this.dataSource || [];
    if (cartList.length === 0) {
      this.cartListElement.innerHTML = "<p>Your cart is empty.</p>";
    } else {
      let result = [];

      cartList.forEach((obj) => {
        const found = result.find((item) => item.Id === obj.Id);

        if (found) {
          found.quantity++;
        } else {
          result.push({ ...obj, quantity: 1 });
        }
      });

      this.renderCartList(result);
    }
  }

  renderCartList(cartList) {
    renderListWithTemplate(cartItemTemplate, this.cartListElement, cartList);
  }
}

export async function productsQuantity(dataSource) {
  const quantityHTML = document.querySelector("#quantity");

  quantityHTML.innerHTML = `Total quantity:${dataSource.length}`;
}

export async function calculateTotalPrice(dataSource) {
  const totalPriceHtml = document.querySelector("#list-total");

  const totalPrice = dataSource.reduce(
    (acc, item) => acc + Number(item.FinalPrice),
    0,
  );

  document.querySelector(".subtotal").textContent = totalPrice;

  totalPriceHtml.innerHTML = `Total:${totalPrice}`;
}
