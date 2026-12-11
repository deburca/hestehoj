/**
 * @file
 * Video component behavior.
 */

export function init() {
  const videos = document.querySelectorAll(".video-component");

  videos.forEach((videoContainer) => {
    const video = videoContainer.querySelector("video");
    if (!video) {
      return;
    }

    const button = videoContainer.querySelector("button");
    if (!button) {
      return;
    }

    button.addEventListener("click", () => {
      if (video.paused) {
        video.play();
        videoContainer.querySelector(".video-icon-play").classList.add("hidden");
        videoContainer.querySelector(".video-icon-pause").classList.remove("hidden");
      } else {
        video.pause();
        videoContainer.querySelector(".video-icon-play").classList.remove("hidden");
        videoContainer.querySelector(".video-icon-pause").classList.add("hidden");
      }
    });

    video.addEventListener("ended", () => {
      button.click();
    });
  });
}
