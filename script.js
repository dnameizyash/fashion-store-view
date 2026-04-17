function openStore(storeName) {
  document.body.style.opacity = "0";
  setTimeout(() => {
    localStorage.setItem("store", storeName);
    window.location.href = "store.html";
  }, 300);
}

window.onload = function () {
  document.body.style.opacity = "1";

  const store = localStorage.getItem("store");

  if (store && document.getElementById("storeTitle")) {
    document.getElementById("storeTitle").innerText = store;
  }
};