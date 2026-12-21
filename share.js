"use strict";

(() => {
  const share = document.getElementById("shareStudio");
  const dialog = document.getElementById("shareLinkDialog");
  const field = document.getElementById("shareLinkUrl");
  const publicUrl = new URL("https://apchen1978.github.io/ai-lyrics-generator-demo/");
  const lang = new URLSearchParams(location.search).get("lang");
  if (lang === "zh" || lang === "en") publicUrl.searchParams.set("lang", lang);

  share.addEventListener("click", async () => {
    const url = publicUrl.href;
    const data = {title: "Lyrics Generator 3.0 · 歌詞創作工作室", url};

    if (typeof navigator.share === "function") {
      try {
        await navigator.share(data);
        return;
      } catch (error) {
        if (error.name === "AbortError") return;
      }
    }

    try {
      await navigator.clipboard.writeText(url);
      notify("已複製作品連結");
    } catch {
      field.value = url;
      dialog.showModal();
      field.select();
    }
  });

  dialog.addEventListener("close", () => share.focus());
})();
