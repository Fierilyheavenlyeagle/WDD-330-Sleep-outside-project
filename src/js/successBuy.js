import { setDataInsideSuccessPage } from "./Success.mjs";

setDataInsideSuccessPage();

window.addEventListener("DOMContentLoaded", () => {
  localStorage.removeItem("order");
});
