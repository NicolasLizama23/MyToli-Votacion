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

document.addEventListener("DOMContentLoaded", () => {
  const nominationsSection = document.querySelector("#nominaciones");
  const mobileVoteButton = document.querySelector("#mobileVoteCta");

  if (!nominationsSection || !mobileVoteButton) {
    return;
  }

  let ticking = false;

  const updateVoteButton = () => {
    const sectionPosition =
      nominationsSection.getBoundingClientRect();

    const hasPassedNominations = sectionPosition.bottom <= 0;

    mobileVoteButton.classList.toggle(
      "is-visible",
      hasPassedNominations
    );

    ticking = false;
  };

  const handleScroll = () => {
    if (!ticking) {
      window.requestAnimationFrame(updateVoteButton);
      ticking = true;
    }
  };

  updateVoteButton();

  window.addEventListener("scroll", handleScroll, {
    passive: true
  });

  window.addEventListener("resize", handleScroll);
});