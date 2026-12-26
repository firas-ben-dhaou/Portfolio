(function() {
  var tiroir = document.getElementById('tiroirPhoto')
    var btnPhoto = document.getElementById("boutonPhoto");
  const zoneCachee = document.getElementById('boiteCachee');
  if (!tiroir || !btnPhoto || !zoneCachee) return;

  var liensCaches = Array.from(zoneCachee.querySelectorAll("a"));
  var timerNav = null; 

  function estOuvert() {
    return tiroir.classList.contains('is-open');
  }

  function changerEtat(ouvert) {
    tiroir.classList.toggle("is-open", ouvert);
    btnPhoto.setAttribute('aria-expanded', String(ouvert));
    zoneCachee.setAttribute("aria-hidden", String(!ouvert));
    if ("inert" in zoneCachee) {
        zoneCachee.inert = !ouvert;
    }
    for (var i = 0; i < liensCaches.length; i++) {
      liensCaches[i].tabIndex = ouvert ? 0 : -1
    }
  }

  btnPhoto.addEventListener('click', function(ev) {
    ev.stopPropagation();
    var next = !estOuvert();
    changerEtat(next);
  });

  document.addEventListener("click", function(ev) {
    if (estOuvert() && !tiroir.contains(ev.target)) {
      changerEtat(false)
    }
  });

  zoneCachee.addEventListener('click', function(ev) {
    var a = ev.target.closest('a');
    if (!a) return;

    var clicNormal =
      ev.button === 0 && !ev.metaKey && !ev.ctrlKey && !ev.shiftKey && !ev.altKey;
    if (!clicNormal) return;

    ev.preventDefault();
    var url = a.getAttribute("href");
    changerEtat(false);
    clearTimeout(timerNav);
    timerNav = setTimeout(function() {
      location.href = url;
    }, 180);
  });

  document.addEventListener('keydown', function(ev) {
    if (ev.key === 'Escape' && estOuvert()) {
      changerEtat(false);
      btnPhoto.focus();
    }
  });

  window.addEventListener("pageshow", function() {
    clearTimeout(timerNav);
    changerEtat(false);
  });

  changerEtat(false);
})();