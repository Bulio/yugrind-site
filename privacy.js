/* YUGRIND — «Le tue scelte sulla privacy», nelle pagine /it/privacy/, /en/privacy/, /es/privacidad/ (17/12/2026).
   Due cose: spegnere il contatore delle persone online (art. 21 GDPR) e cancellare quello che il sito ha salvato nel browser. */
(function () {
  "use strict";
  var box = document.getElementById("ygScelte");
  if (!box) return;
  var T = {
    it: { off: "Non contarmi tra le persone online", on: "Contami di nuovo tra le persone online",
          sOn: "Contatore: attivo. Ti contiamo quando hai aperta l'app o la Sala 3D.", sOff: "Contatore: spento su questo browser.",
          sGpc: "Il tuo browser chiede di non essere tracciato: non ti contiamo.",
          del: "Cancella i dati salvati in questo browser",
          ask: "Cancellare piano, diario, preferenze, progressi del gioco e l'accesso salvati in questo browser? Non si recuperano.",
          done: "Fatto: i dati salvati in questo browser sono stati cancellati.", err: "Il browser non permette di salvare la scelta." },
    en: { off: "Do not count me among the people online", on: "Count me among the people online again",
          sOn: "Counter: on. You are counted while the app or the 3D Room is open.", sOff: "Counter: off in this browser.",
          sGpc: "Your browser asks not to be tracked: we do not count you.",
          del: "Delete the data saved in this browser",
          ask: "Delete the plan, diary, preferences, game progress and login saved in this browser? They cannot be recovered.",
          done: "Done: the data saved in this browser has been deleted.", err: "Your browser does not allow saving this choice." },
    es: { off: "No contarme entre las personas en línea", on: "Volver a contarme entre las personas en línea",
          sOn: "Contador: activado. Te contamos mientras la app o la Sala 3D están abiertas.", sOff: "Contador: desactivado en este navegador.",
          sGpc: "Tu navegador pide no ser rastreado: no te contamos.",
          del: "Borrar los datos guardados en este navegador",
          ask: "¿Borrar el plan, el diario, las preferencias, el progreso del juego y el acceso guardados en este navegador? No se pueden recuperar.",
          done: "Hecho: los datos guardados en este navegador se han borrado.", err: "El navegador no permite guardar esta elección." }
  }[(document.documentElement.lang || "it").slice(0, 2)];
  if (!T) return;
  var gpc = navigator.globalPrivacyControl === true || navigator.doNotTrack === "1";
  function spento() { try { return localStorage.getItem("yg_no_conta") === "1"; } catch (e) { return false; } }
  function el(tag, cls) { var n = document.createElement(tag); if (cls) n.className = cls; return n; }
  var stato = el("p"), riga = el("p"), bConta = el("button", "btn ghost"), bDel = el("button", "btn ghost"), msg = el("p", "meta");
  stato.setAttribute("role", "status"); msg.setAttribute("role", "status");
  bConta.type = bDel.type = "button";
  function disegna() {
    stato.textContent = gpc ? T.sGpc : spento() ? T.sOff : T.sOn;
    bConta.textContent = spento() ? T.on : T.off;
    bConta.style.display = gpc ? "none" : "";  // .btn ha un display suo: [hidden] non basterebbe
  }
  bConta.addEventListener("click", function () {
    try { if (spento()) localStorage.removeItem("yg_no_conta"); else localStorage.setItem("yg_no_conta", "1"); msg.textContent = ""; }
    catch (e) { msg.textContent = T.err; }
    disegna();
  });
  bDel.textContent = T.del;
  bDel.addEventListener("click", function () {
    if (!window.confirm(T.ask)) return;
    var no = spento();
    try { localStorage.clear(); sessionStorage.clear(); if (no) localStorage.setItem("yg_no_conta", "1"); msg.textContent = T.done; }
    catch (e) { msg.textContent = T.err; }
    disegna();
  });
  riga.appendChild(bConta); riga.appendChild(document.createTextNode(" ")); riga.appendChild(bDel);
  box.appendChild(stato); box.appendChild(riga); box.appendChild(msg);
  disegna();
})();
