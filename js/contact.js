(function() {
  var emailDest = "bendhaoufiras01@gmail.com"
    var monForm = document.getElementById("contactForm");
  const zoneFeedback = document.getElementById('formFeedback');

  if (!monForm || !zoneFeedback) return;

  monForm.addEventListener('submit', function(ev) {
    ev.preventDefault();

    var nomSaisi = monForm.nom.value.trim()
    var emailSaisi = monForm.email.value.trim();
    var sujetChoisi = "Contact";
    if (monForm.sujet) {
      sujetChoisi = monForm.sujet.options[monForm.sujet.selectedIndex].text;
    }
    var msgSaisi = monForm.message.value.trim();

    if (!nomSaisi || !emailSaisi || !msgSaisi) {
      zoneFeedback.textContent = "Merci de renseigner votre nom, votre adresse e-mail et votre message.";
      zoneFeedback.dataset.state = 'error';
      return;
    }

    if (!monForm.email.checkValidity()) {
      zoneFeedback.textContent = 'L’adresse e-mail saisie ne semble pas valide.';
      zoneFeedback.dataset.state = "error"
      return;
    }

    var brouillonTxt =
      "À : " + emailDest + "\n" +
      "Objet : [Portfolio] " + sujetChoisi + " — " + nomSaisi + "\n" +
      "Nom : " + nomSaisi + "\n" +
      "E-mail : " + emailSaisi + "\n" +
      "Sujet : " + sujetChoisi + "\n\n" +
      msgSaisi;

    var sujetEnc = encodeURIComponent("[Portfolio] " + sujetChoisi + " — " + nomSaisi);
    var corpsEnc = encodeURIComponent(
      "Nom : " + nomSaisi + "\nE-mail : " + emailSaisi + "\nSujet : " + sujetChoisi + "\n\nMessage :\n" + msgSaisi
    );
    var lienMailto = "mailto:" + emailDest + "?subject=" + sujetEnc + "&body=" + corpsEnc;

    window.location.href = lienMailto;

    zoneFeedback.dataset.state = "ok";
    zoneFeedback.replaceChildren();

    var txtDebut = document.createTextNode('Messagerie sollicitée. ');
    var lienBrouillon = document.createElement('a');
    lienBrouillon.href = lienMailto;
    lienBrouillon.textContent = "Ouvrir le brouillon";

    var btnCopier = document.createElement("button");
    btnCopier.type = "button";
    btnCopier.className = "btn btn-outline btn-sm";
    btnCopier.textContent = 'Copier le message';
    btnCopier.style.marginLeft = "8px"  

    btnCopier.addEventListener("click", async function() {
      try {
        await navigator.clipboard.writeText(brouillonTxt);
        btnCopier.textContent = "Copié";
      } catch (err) {
        btnCopier.textContent = 'Copie impossible';
      }
    });

    zoneFeedback.append(txtDebut, lienBrouillon, btnCopier);
  });

  monForm.addEventListener('reset', function() {
    zoneFeedback.replaceChildren();
    delete zoneFeedback.dataset.state;
  });
})();