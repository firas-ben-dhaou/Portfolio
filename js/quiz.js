var repQuiz = {
  q1: { key: "a", label: "Elle peut être contournée côté navigateur" },
  q2: { key: 'b', label: "HTTPS chiffre les échanges via TLS" },
  q3: { key: "a", label: "L’injection XSS" },
  q4: { key: 'b', label: "Traduire un domaine en adresse IP" },
  q5: { key: "c", label: "Access-Control-Allow-Origin (CORS)" },
  q6: { key: 'a', label: "22" },
  q7: { key: "b", label: "Phishing" },
  q8: { key: "b", label: "HttpOnly" },
  q9: { key: 'b', label: "Couche 3 (Réseau)" },
  q10: { key: "b", label: "Hachage lent salé (Argon2 / bcrypt)" }
}

const formQuiz = document.getElementById("quizForm");
var boiteRes = document.getElementById('quizResult')
var txtScore = document.getElementById("quizScore");
const listeCorr = document.getElementById('quizCorrections');

formQuiz.addEventListener("submit", function(ev) {
  ev.preventDefault()
  var fd = new FormData(formQuiz);
  var pts = 0;
  var lignes = [];

  var cles = Object.keys(repQuiz);
  for (var i = 0; i < cles.length; i++) {
    var nomQ = cles[i];
    var attendue = repQuiz[nomQ];
    var repUser = fd.get(nomQ);
    var bon = repUser === attendue.key;
    if (bon) {
      pts = pts + 1;
    }

    var inp = formQuiz.querySelector('input[name="' + nomQ + '"]');
    var fs = null;
    if (inp) {
      fs = inp.closest("fieldset");
    }
    if (fs) {
      fs.classList.remove("fieldset-ok", "fieldset-err")
      if (bon) {
        fs.classList.add('fieldset-ok');
      } else {
        fs.classList.add('fieldset-err');
      }
    }

    var etat = "Non répondu";
    if (bon) {
      etat = "OK";
    } else if (repUser) {
      etat = "Incorrect";
    }

    var li = document.createElement('li');
    li.className = bon ? "quiz-ok" : "quiz-err";
    li.textContent = "Q" + (i + 1) + " — Réponse correcte : " + attendue.label + " (" + etat + ")"
    lignes.push(li);
  }

  listeCorr.replaceChildren.apply(listeCorr, lignes);
  txtScore.textContent = 'Note : ' + pts + ' / ' + Object.keys(repQuiz).length;
  boiteRes.hidden = false
});

formQuiz.addEventListener('reset', function() {
  var fieldsets = formQuiz.querySelectorAll("fieldset");
  for (var j = 0; j < fieldsets.length; j++) {
    fieldsets[j].classList.remove('fieldset-ok', 'fieldset-err');
  }
  boiteRes.hidden = true;
  listeCorr.replaceChildren();
  txtScore.textContent = ""
});