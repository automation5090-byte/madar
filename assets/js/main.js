/* مدار — site behaviour */
(function () {
  "use strict";

  var header = document.querySelector(".header");
  var burger = document.querySelector(".burger");
  if (burger && header) {
    burger.addEventListener("click", function () {
      var open = header.classList.toggle("is-open");
      burger.setAttribute("aria-expanded", open ? "true" : "false");
    });
    header.querySelectorAll(".nav a").forEach(function (a) {
      a.addEventListener("click", function () {
        header.classList.remove("is-open");
        burger.setAttribute("aria-expanded", "false");
      });
    });
  }

  // reveal on scroll
  var items = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && items.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add("in"); });
  }

  // year
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  // quote / contact form -> whatsapp message
  var form = document.querySelector("form[data-wa]");
  if (form) {
    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var phone = form.getAttribute("data-wa");
      var data = new FormData(form);
      var lines = ["طلب من موقع " + (form.getAttribute("data-brand") || "")];
      data.forEach(function (v, k) {
        if (String(v).trim() === "") return;
        lines.push(k + ": " + String(v).trim());
      });
      var url = "https://wa.me/" + phone + "?text=" + encodeURIComponent(lines.join("\n"));
      var out = form.querySelector(".form__note");
      if (out) out.textContent = "جاري فتح واتساب برسالة جاهزة…";
      window.open(url, "_blank", "noopener");
    });
  }
})();
