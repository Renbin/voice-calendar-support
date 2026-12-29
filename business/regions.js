(() => {
  const menu = document.getElementById("region");
  const video = document.getElementById("example");
  const regions = new Set(Array.from(menu.options, item => item.value));
  const query = new URL(location.href).searchParams.get("region")?.toUpperCase();
  const preference = (navigator.languages || [navigator.language]).find(l => /^en-(US|GB|CA|AU)$/i.test(l));
  menu.value = regions.has(query) ? query : (preference || "en-US").slice(-2).toUpperCase();
  function choose(updateURL) {
    const region = menu.value;
    if (!regions.has(region)) return;
    const code = "en-" + region;
    document.documentElement.lang = code;
    const source = video.querySelector("source");
    const captions = video.querySelector("track");
    if (captions.srclang !== code) {
      const file = "../business/" + code;
      video.pause();
      video.poster = file + ".jpg?v=e2dec29";
      source.src = file + ".mp4?v=e2dec29";
      video.querySelector("a").href = source.src;
      captions.srclang = code;
      captions.label = "English (" + menu.selectedOptions[0].text + ")";
      captions.src = file + ".vtt?v=e2dec29";
      video.load();
    }
    if (updateURL) {
      const url = new URL(location.href);
      url.searchParams.set("region", region);
      history.replaceState(null, "", url);
    }
  }
  menu.disabled = false;
  choose(false);
  menu.addEventListener("change", () => choose(true));
})();
