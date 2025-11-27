import {
  getLocalStorage,
  loadHeaderFooter,
  createBreadcrumbInCart,
} from "../js/utils.mjs";
import ProductsBought from "../js/ShoppingCart.mjs";

import { productsQuantity, calculateTotalPrice } from "../js/ShoppingCart.mjs";

const dataSource = getLocalStorage("so-cart");

const cartListElement = document.querySelector(".cart-product-list");

const productsCartList = new ProductsBought(dataSource, cartListElement);

calculateTotalPrice(dataSource);

productsQuantity(dataSource);

createBreadcrumbInCart();

productsCartList.init();

loadHeaderFooter();
