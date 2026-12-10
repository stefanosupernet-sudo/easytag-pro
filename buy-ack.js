(function () {
  var links = document.querySelectorAll(".cta-box a[href*='buy.stripe.com']");
  if (!links.length) return;
  var en = location.pathname.indexOf("/en/") === 0 || location.pathname === "/en";
  links.forEach(function (a) {
    var label = document.createElement("label");
    label.style.cssText = "display:flex;gap:8px;align-items:flex-start;font-size:13px;line-height:1.45;margin:0 0 14px;text-align:left";
    var box = document.createElement("input");
    box.type = "checkbox";
    box.style.marginTop = "3px";
    var text = document.createElement("span");
    text.innerHTML = en
      ? 'I accept the <a href="/en/terms">terms of sale</a>, including the withdrawal rules for this product.'
      : 'Accetto i <a href="/termini">Termini di vendita</a>, inclusa la disciplina del recesso per questo prodotto.';
    label.appendChild(box);
    label.appendChild(text);
    a.parentNode.insertBefore(label, a);
    function sync() {
      var on = box.checked;
      a.style.pointerEvents = on ? "" : "none";
      a.style.opacity = on ? "" : "0.45";
      a.setAttribute("aria-disabled", on ? "false" : "true");
    }
    box.addEventListener("change", sync);
    a.addEventListener("click", function (e) {
      if (!box.checked) e.preventDefault();
    });
    sync();
  });
})();
