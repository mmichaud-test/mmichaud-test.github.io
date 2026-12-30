document.addEventListener("DOMContentLoaded", function () {
  fetch('./assets/menu.html')
    .then(response => {
      if (!response.ok) {
        throw new Error(`Erreur de chargement : ${response.status}`);
      }
      return response.text();
    })
    .then(html => {
      document.getElementById('p2').innerHTML = html;
	  setMenu();
    })
    .catch(error => {
      console.error('Erreur lors du chargement du menu :', error);
    });
});

function setMenu() {
  var ulSym = document.getElementById("menuSym");
  var ulAnc = document.getElementById("menuAnc");
  var ulMat = document.getElementById("menuMat");
  var ulMon = document.getElementById("menuMon");
  var ulDae = document.getElementById("menuDae");
  var ulDra = document.getElementById("menuDra");
  var ulNpc = document.getElementById("menuNpc");
  
  var currentUrl = window.location.pathname;
  
  switch (currentUrl) {
    case "/contact":
    case "/login":
    case "/index_ancestries.html":
      ulAnc.style.display = "block";
      break;
	case "/index_material.html":
      ulMat.style.display = "block";
      break;
    case "/index_monster.html":
      ulMon.style.display = "block";
      break;
    case "/index_monster_daelkyr.html":
      ulDae.style.display = "block";
      break;
    case "/index_npc.html":
      ulNpc.style.display = "block";
      break;
    case "/index.html":
      ulSym.style.display = "block";
      break;
	case "/index_dragonmark.html":
      ulDra.style.display = "block";
      break;
    default:
      // Le menu reste visible
      break;
  }
}

// Clic a l'exterieur d'une page (.phb) : remonte rapidement au menu
document.addEventListener("DOMContentLoaded", function () {
  var SCROLL_MS = 350; // duree de l'animation, en millisecondes
  var menu = document.getElementById("p2");
  if (!menu) return;

  // Curseur "main" dans les marges, pour montrer qu'on peut cliquer
  var style = document.createElement("style");
  style.textContent = "html, body { cursor: pointer; } .phb { cursor: auto; }";
  document.head.appendChild(style);

  var frame = null;
  function stop() {
    if (frame) cancelAnimationFrame(frame);
    frame = null;
  }

  function scrollToMenu() {
    stop();
    var from = window.pageYOffset;
    var to = Math.max(0, menu.getBoundingClientRect().top + from - 30);
    var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      window.scrollTo(0, to);
      return;
    }
    var start = null;
    function step(now) {
      if (start === null) start = now;
      var t = Math.min(1, (now - start) / SCROLL_MS);
      var ease = 1 - Math.pow(1 - t, 3); // rapide au debut, doux a la fin
      window.scrollTo(0, from + (to - from) * ease);
      frame = t < 1 ? requestAnimationFrame(step) : null;
    }
    frame = requestAnimationFrame(step);
  }

  document.addEventListener("click", function (e) {
    if (e.target.closest(".phb, a, button, input, select, textarea")) return;
    if (String(window.getSelection())) return; // du texte est selectionne
    scrollToMenu();
  });

  // La molette ou le doigt reprend le controle pendant l'animation
  window.addEventListener("wheel", stop, { passive: true });
  window.addEventListener("touchstart", stop, { passive: true });
});
