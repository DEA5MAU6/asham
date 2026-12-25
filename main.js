// Mahsa's Secret Box — browser-native navigation and password handler.
// No Python runtime or external JavaScript library is required.

(() => {
  const PASSWORD = "asham";

  function showScreen(screenId) {
    document.querySelectorAll(".view").forEach((view) => {
      view.classList.remove("active");
    });

    const next = document.getElementById(screenId);
    if (next) next.classList.add("active");

    // Start the song whenever the third screen opens; stop it when leaving.
    const pageThreeMusic = document.getElementById("page-three-music");
    if (pageThreeMusic) {
      if (screenId === "third-screen") {
        const playAttempt = pageThreeMusic.play();
        if (playAttempt && typeof playAttempt.catch === "function") {
          playAttempt.catch(() => {
            // Some browsers block autoplay until the visitor interacts.
          });
        }
      } else {
        pageThreeMusic.pause();
      }
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  const passwordForm = document.getElementById("password-form");
  const passwordInput = document.getElementById("password-input");
  const passwordError = document.getElementById("password-error");

  passwordForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const entered = passwordInput.value.trim().toLowerCase();

    if (entered === PASSWORD) {
      passwordError.textContent = "";
      passwordInput.value = "";
      showScreen("welcome-screen");
    } else {
      passwordError.textContent = "ACCESS DENIED — TRY AGAIN.";
      passwordInput.value = "";
      passwordInput.focus();
    }
  });

  document.getElementById("continue-button").addEventListener("click", () => {
    showScreen("story-screen");
  });

  document.getElementById("next-button").addEventListener("click", () => {
    showScreen("last-screen");
  });

  document.getElementById("back-button").addEventListener("click", () => {
    showScreen("story-screen");
  });

  document.getElementById("third-next-button").addEventListener("click", () => {
    showScreen("third-screen");
  });

  document.getElementById("third-back-button").addEventListener("click", () => {
    showScreen("last-screen");
  });
})();
