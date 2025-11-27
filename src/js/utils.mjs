export function qs(selector, parent = document) {
  return parent.querySelector(selector);
}


export function getLocalStorage(key) {
  return JSON.parse(localStorage.getItem(key));
}


export function setLocalStorage(key, data) {
  localStorage.setItem(key, JSON.stringify(data));
}


export function setClick(selector, callback) {
  const element = qs(selector);

  element.addEventListener("touchend", (event) => {
    event.preventDefault();
    callback();
  });

  element.addEventListener("click", callback);
}


export function getParam() {
  const queryString = window.location.search;
  const urlParams = new URLSearchParams(queryString);
  return urlParams.get("product");
}


export function renderListWithTemplate(
  template,
  parentElement,
  list,
  position = "afterbegin",
  clear = false,
) {
  const htmlStrings = list.map(template);

  if (clear) {
    parentElement.innerHTML = "";
  }

  parentElement.insertAdjacentHTML(position, htmlStrings.join(""));
}

export function renderWithTemplate(template, parentElement, data, callback) {
  parentElement.innerHTML = template;
  if (callback) {
    callback(data);
  }
}

export async function loadHeaderFooter() {
  const header = document.querySelector("#main-header");
  const footer = document.querySelector("#main-footer");

  
  const headerHTML = await fetch("../partials/header.html").then((res) =>
    res.text(),
  );
  const footerHTML = await fetch("../partials/footer.html").then((res) =>
    res.text(),
  );


  header.innerHTML = headerHTML;
  footer.innerHTML = footerHTML;

  dynamicCartIcon();
}

export function getCategory() {
  const queryString = window.location.search;
  const urlParams = new URLSearchParams(queryString);
  return urlParams.get("category");
}

export function renderCategoryWithTemplate(
  template,
  parentElement,
  list,
  position = "afterbegin",
  clear = false,
) {
  const htmlStrings = list.map(template);

  if (clear) {
    parentElement.innerHTML = "";
  }

  parentElement.insertAdjacentHTML(position, htmlStrings.join(""));
}

export async function createBreadcrumbInListing(productsArray, category) {
  const breadcrumb = document.querySelector("#breadcrumb");

  breadcrumb.innerHTML = `<a href="">${category}</a> <span class="separator">></span> <a href="">(${productsArray.length} items)</a>`;
}

export async function createBreadcrumbInProduct(category) {
  const breadcrumb = document.querySelector("#breadcrumb");

  breadcrumb.innerHTML = `<a href="">${category}</a>`;
}

export async function createBreadcrumbInCart() {
  const breadcrumb = document.querySelector("#breadcrumb");

  breadcrumb.innerHTML = `<a href ="">Cart</a>`;
}

export async function dynamicCartIcon() {
  const counter = document.querySelector(".counter");

  const items = getLocalStorage("so-cart");

  const itemsLength = items.length;

  counter.textContent = itemsLength;
}
