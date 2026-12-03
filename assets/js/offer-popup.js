/* Paradise Stay — Goa villa + free cruise party offer popup.
   Shows once per visit on the home page. To turn it off, set OFFER_ON to false
   or remove the <script src="assets/js/offer-popup.js"> line from index.html. */
(function () {
  var OFFER_ON = true;
  var KEY = "ps-cruise-offer-seen";
  if (!OFFER_ON) return;
  try { if (sessionStorage.getItem(KEY)) return; } catch (e) {}

  var S = window.SITE || {};
  var wa = S.whatsapp || "919607955015";
  var msg = "Hello " + (S.name || "Paradise Stay") + "! I'd like to book a villa for 4+ nights with the free cruise party pass offer.";
  var waHref = "https://wa.me/" + wa + "?text=" + encodeURIComponent(msg);

  var css = "" +
    ".ps-offer{position:fixed;inset:0;z-index:300;display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(20,44,107,.45);opacity:0;transition:opacity .3s ease}" +
    ".ps-offer.is-open{opacity:1}" +
    ".ps-offer__card{position:relative;width:100%;max-width:540px;max-height:calc(100vh - 32px);overflow-y:auto;background:#fff;border-radius:20px;border:1px solid var(--line,#D9DFEB);box-shadow:0 30px 60px -20px rgba(16,26,51,.45);transform:translateY(16px) scale(.96);transition:transform .35s cubic-bezier(.2,.9,.3,1.2);font-family:var(--body,sans-serif);color:var(--ink,#101A33)}" +
    ".ps-offer.is-open .ps-offer__card{transform:none}" +
    ".ps-offer__x{position:absolute;top:12px;right:12px;width:36px;height:36px;border-radius:50%;border:1px solid var(--line,#D9DFEB);background:#fff;color:var(--cobalt,#1D3F94);font-size:22px;line-height:1;cursor:pointer;display:flex;align-items:center;justify-content:center}" +
    ".ps-offer__x:hover{background:var(--wash,#F4F6F3)}" +
    ".ps-offer__top{background:var(--mango-soft,#FFF2C9);padding:28px 24px 22px;text-align:center;border-bottom:1px solid #F3DF9C}" +
    ".ps-offer__tag{display:inline-block;background:var(--cobalt,#1D3F94);color:#fff;font-size:.72rem;font-weight:600;letter-spacing:.1em;padding:.3rem .85rem;border-radius:999px}" +
    ".ps-offer__title{font-family:var(--display,serif);font-weight:400;font-size:clamp(1.9rem,6vw,2.4rem);line-height:1.08;color:var(--cobalt,#1D3F94);margin:.75rem 0 0}" +
    ".ps-offer__title span{display:block;color:#B9790B;font-size:.78em;margin-top:.15rem}" +
    ".ps-offer__lead{padding:18px 24px 4px;text-align:center;color:var(--muted,#56607A);font-size:1rem}" +
    ".ps-offer__lead b{color:var(--cobalt,#1D3F94)}" +
    ".ps-offer__free{display:inline-block;margin-top:.7rem;background:#E7F5EC;color:var(--wa,#128C4A);font-size:.88rem;font-weight:600;padding:.35rem .85rem;border-radius:999px}" +
    ".ps-offer__feat{list-style:none;margin:0;padding:16px 26px;display:grid;grid-template-columns:1fr 1fr;gap:12px 16px}" +
    ".ps-offer__feat li{display:flex;align-items:center;gap:.6rem;font-size:.92rem;font-weight:500}" +
    ".ps-offer__feat i{flex:none;width:34px;height:34px;border-radius:10px;background:#E8EEFB;display:flex;align-items:center;justify-content:center;font-style:normal;font-size:17px}" +
    ".ps-offer__stats{margin:0 24px;background:var(--wash,#F4F6F3);border-radius:14px;padding:12px;display:grid;grid-template-columns:repeat(3,1fr);text-align:center;font-size:.8rem;color:var(--muted,#56607A)}" +
    ".ps-offer__stats div+div{border-left:1px solid var(--line,#D9DFEB)}" +
    ".ps-offer__stats strong{display:block;font-size:1.1rem;color:var(--cobalt,#1D3F94)}" +
    ".ps-offer__cta{display:flex;flex-wrap:wrap;gap:10px;padding:18px 24px 8px}" +
    ".ps-offer__btn{flex:1 1 180px;display:flex;align-items:center;justify-content:center;gap:.5rem;padding:.85rem 1rem;border-radius:12px;font-weight:600;font-size:1rem;text-decoration:none;border:1.5px solid var(--cobalt,#1D3F94)}" +
    ".ps-offer__btn--wa{background:var(--wa,#128C4A);border-color:var(--wa,#128C4A);color:#fff}" +
    ".ps-offer__btn--wa:hover{background:var(--wa-hover,#0E7A3F);color:#fff}" +
    ".ps-offer__btn--ghost{color:var(--cobalt,#1D3F94);background:#fff}" +
    ".ps-offer__btn--ghost:hover{background:#E8EEFB}" +
    ".ps-offer__note{text-align:center;font-size:.8rem;color:var(--muted,#56607A);padding:6px 24px 20px}" +
    "@media (max-width:420px){.ps-offer__feat{grid-template-columns:1fr}.ps-offer__top{padding:24px 18px 18px}}" +
    "body.ps-offer-lock{overflow:hidden}";

  var html = "" +
    '<div class="ps-offer__card" role="dialog" aria-modal="true" aria-labelledby="ps-offer-title">' +
      '<button type="button" class="ps-offer__x" aria-label="Close offer">&times;</button>' +
      '<div class="ps-offer__top">' +
        '<span class="ps-offer__tag">EXCLUSIVE GOA OFFER</span>' +
        '<h2 class="ps-offer__title" id="ps-offer-title">Luxury villa stay<span>+ free cruise party pass</span></h2>' +
      "</div>" +
      '<div class="ps-offer__lead">Book <b>4 nights or more</b> and enjoy a night of fun on the sea.<br>' +
        '<span class="ps-offer__free">&#10003; No extra payment for the cruise party</span></div>' +
      '<ul class="ps-offer__feat">' +
        '<li><i aria-hidden="true">&#127969;</i>Premium luxury villa</li>' +
        '<li><i aria-hidden="true">&#129346;</i>Food and drinks included</li>' +
        '<li><i aria-hidden="true">&#127925;</i>Live music and dance</li>' +
        '<li><i aria-hidden="true">&#128101;</i>Up to 20 people</li>' +
      "</ul>" +
      '<div class="ps-offer__stats">' +
        "<div><strong>4–5+</strong>nights</div>" +
        "<div><strong>₹40,000+</strong>min. booking</div>" +
        "<div><strong>1–2</strong>cruise nights</div>" +
      "</div>" +
      '<div class="ps-offer__cta">' +
        '<a class="ps-offer__btn ps-offer__btn--wa" target="_blank" rel="noopener" href="' + waHref + '">Book on WhatsApp</a>' +
        '<a class="ps-offer__btn ps-offer__btn--ghost" href="villas.html">View villas</a>' +
      "</div>" +
      '<p class="ps-offer__note">Cruise passes for 1–2 nights as per package. Don’t miss this exclusive offer.</p>' +
    "</div>";

  function open() {
    var style = document.createElement("style");
    style.textContent = css;
    document.head.appendChild(style);

    var box = document.createElement("div");
    box.className = "ps-offer";
    box.innerHTML = html;
    document.body.appendChild(box);
    document.body.classList.add("ps-offer-lock");
    var last = document.activeElement;

    function close() {
      try { sessionStorage.setItem(KEY, "1"); } catch (e) {}
      box.classList.remove("is-open");
      document.body.classList.remove("ps-offer-lock");
      document.removeEventListener("keydown", onKey);
      setTimeout(function () { box.remove(); }, 300);
      if (last && last.focus) last.focus();
    }
    function onKey(e) { if (e.key === "Escape") close(); }

    box.querySelector(".ps-offer__x").addEventListener("click", close);
    box.addEventListener("click", function (e) { if (e.target === box) close(); });
    box.querySelectorAll(".ps-offer__btn").forEach(function (a) {
      a.addEventListener("click", function () { try { sessionStorage.setItem(KEY, "1"); } catch (e) {} });
    });
    document.addEventListener("keydown", onKey);

    requestAnimationFrame(function () {
      box.classList.add("is-open");
      box.querySelector(".ps-offer__x").focus();
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () { setTimeout(open, 800); });
  } else {
    setTimeout(open, 800);
  }
})();
