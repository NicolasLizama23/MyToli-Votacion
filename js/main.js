(() => {
  "use strict";

  const year = document.querySelector("#currentYear");
  if (year) {
    year.textContent = new Date().getFullYear();
  }

  const video = document.querySelector("#voteVideo");
  const setupNote = document.querySelector("#videoSetupNote");

  if (video && setupNote) {
    const hideSetupNote = () => setupNote.classList.add("d-none");
    const showSetupNote = () => setupNote.classList.remove("d-none");

    video.addEventListener("loadeddata", hideSetupNote, { once: true });
    video.addEventListener("error", showSetupNote, true);
  }
})();
