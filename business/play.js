(() => {
  const video = document.getElementById("example");
  const play = document.getElementById("play");
  if (!video || !play || !video.canPlayType("video/mp4")) return;
  play.hidden = false;
  play.addEventListener("click", () => {
    video.scrollIntoView({block:"center"});
    video.focus({preventScroll:true});
    if (video.ended) video.currentTime = 0;
    video.play().catch(() => video.focus());
  });
})();
