document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.getElementById("modeToggle");
  if(!toggle) return;

  // تحميل الوضع المحفوظ من LocalStorage
  if(localStorage.getItem("mode") === "dark"){
    document.body.classList.add("dark");
    toggle.innerText = "☀️";
  } else {
    toggle.innerText = "🌙";
  }

  // تفعيل الوضع عند الضغط على الزر
  toggle.addEventListener("click", () => {
    document.body.classList.toggle("dark");

    if(document.body.classList.contains("dark")){
      localStorage.setItem("mode","dark");
      toggle.innerText = "☀️";
    } else {
      localStorage.setItem("mode","light");
      toggle.innerText = "🌙";
    }
  });
});
document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.getElementById("modeToggle");
  if (!toggle) return;

  // تحميل الوضع المحفوظ من LocalStorage
  if (localStorage.getItem("mode") === "dark") {
    document.body.classList.add("dark");
    toggle.innerText = "☀️";
  } else {
    toggle.innerText = "🌙";
  }

  // تفعيل الوضع عند الضغط على الزر
  toggle.addEventListener("click", () => {
    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
      localStorage.setItem("mode", "dark");
      toggle.innerText = "☀️";
    } else {
      localStorage.setItem("mode", "light");
      toggle.innerText = "🌙";
    }
  });
});
