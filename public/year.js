// Keeps the footer copyright year current. The year in the HTML is the no-JS fallback.
document.querySelectorAll('.copyright-year').forEach((el) => {
  el.textContent = new Date().getFullYear();
});
