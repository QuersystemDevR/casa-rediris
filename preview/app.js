// Evita submit real en preview
document.getElementById("loginForm")?.addEventListener("submit", (e) => e.preventDefault());

// Activa :placeholder-shown para el floating label mock
["username", "password"].forEach((id) => {
  const el = document.getElementById(id);
  if (el && !el.getAttribute("placeholder")) el.setAttribute("placeholder", " ");
});

// Toggle contraseña: mostrar SOLO mientras se mantiene pulsado
const pwd = document.getElementById("password");
const toggle = document.getElementById("togglePwd");

function setToggleVisibility() {
  if (!toggle || !pwd) return;
  toggle.style.display = pwd.value && pwd.value.length > 0 ? "block" : "none";
}

function showPwd() { if (pwd) pwd.type = "text"; }
function hidePwd() { if (pwd) pwd.type = "password"; }

if (pwd && toggle) {
  setToggleVisibility();
  pwd.addEventListener("input", setToggleVisibility);

  // Mouse
  toggle.addEventListener("mousedown", showPwd);
  toggle.addEventListener("mouseup", hidePwd);
  toggle.addEventListener("mouseleave", hidePwd);

  // Touch
  toggle.addEventListener("touchstart", (e) => { e.preventDefault(); showPwd(); }, { passive: false });
  toggle.addEventListener("touchend", hidePwd);
  toggle.addEventListener("touchcancel", hidePwd);

  // Teclado
  toggle.addEventListener("keydown", (e) => {
    if (e.key === " " || e.key === "Enter") { e.preventDefault(); showPwd(); }
  });
  toggle.addEventListener("keyup", hidePwd);
}
