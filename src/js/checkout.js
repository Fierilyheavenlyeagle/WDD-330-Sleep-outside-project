import { loadHeaderFooter } from "./utils.mjs";

import { getLocalStorage } from "./utils.mjs";

import {
  calculateCheckoutprices,
  setDataInsideServer,
} from "../js/checkoutUtils.mjs";

const dataSource = getLocalStorage("so-cart");

calculateCheckoutprices(dataSource);

document.querySelector(".subtotal");

const total = document.querySelector(".total").textContent;

const shipping = document.querySelector(".shipping").textContent;

const tax = document.querySelector(".tax").textContent;

const form = document.querySelector(".form");

setDataInsideServer(form, dataSource, total, shipping, tax);

loadHeaderFooter();
