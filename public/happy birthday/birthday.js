const cover = document.querySelector("#card-cover");
const message = document.querySelector("#birthday-message");
const openButton = document.querySelector("#open-card");
const closeButton = document.querySelector("#close-card");
let openingTimer;

function finishOpening() {
  if (!cover.classList.contains("is-opening")) {
    return;
  }

  window.clearTimeout(openingTimer);
  cover.hidden = true;
  closeButton.focus();
}

cover.addEventListener("transitionend", (event) => {
  if (event.target === cover && event.propertyName === "transform") {
    finishOpening();
  }
});

openButton.addEventListener("click", () => {
  message.hidden = false;
  cover.inert = true;
  cover.setAttribute("aria-hidden", "true");
  cover.classList.add("is-opening");
  openingTimer = window.setTimeout(finishOpening, 1000);
});

closeButton.addEventListener("click", () => {
  window.clearTimeout(openingTimer);
  message.hidden = true;
  cover.hidden = false;
  cover.inert = false;
  cover.removeAttribute("aria-hidden");
  cover.classList.remove("is-opening");
  openButton.focus();
});
