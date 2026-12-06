(() => {
  "use strict";
  const post = window.BLUE_PRINCE_POST;
  const $ = (id) => document.getElementById(id);
  const date = new Date(`${post.date}T12:00:00Z`);
  if (Number.isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== post.date) {
    throw new Error("The announcement date must be a valid YYYY-MM-DD date in post.js.");
  }
  const formattedDate = new Intl.DateTimeFormat("en-US", {
    weekday: "short", month: "long", day: "numeric", year: "numeric", timeZone: "UTC"
  }).format(date);
  ["post-date", "feed-date"].forEach((id) => {
    $(id).textContent = formattedDate;
    $(id).dateTime = post.date;
  });
  ["post-title", "feed-title"].forEach((id) => { $(id).textContent = post.title; });
  $("post-category").textContent = post.category;
  $("post-greeting").textContent = post.greeting;
  $("banner-label").textContent = post.bannerLabel;
  $("feed-excerpt").textContent = post.paragraphs[0];
  ["likes", "discussionPosts"].forEach((key) => {
    if (!Number.isSafeInteger(post[key]) || post[key] < 0) {
      throw new Error(`${key} must be a non-negative integer in post.js.`);
    }
  });
  ["discussion-count", "feed-discussion-count"].forEach((id) => {
    $(id).textContent = String(post.discussionPosts);
  });
  [...post.paragraphs, post.signoff].forEach((text) => {
    const paragraph = document.createElement("p");
    paragraph.textContent = text;
    $("post-body").append(paragraph);
  });
  document.title = `Blue Prince :: ${post.title}`;

  let toastTimer;
  function notify(message) {
    $("status").textContent = message;
    $("status").classList.add("visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => $("status").classList.remove("visible"), 4000);
  }
  function readPreference(key) {
    try { return localStorage.getItem(`blue-prince-gift:${key}`); }
    catch (error) {
      console.warn("Local preferences could not be read.", error);
      notify("Browser storage is unavailable. Reactions will last until you close this page.");
      return null;
    }
  }
  function savePreference(key, value) {
    try { localStorage.setItem(`blue-prince-gift:${key}`, value); }
    catch (error) {
      console.warn("Local preference could not be saved.", error);
      notify("Your browser couldn't save this preference. It will last only for this visit.");
    }
  }

  const dialog = $("announcement");
  const article = dialog.querySelector("article");
  function openPost() {
    if (dialog.open) return;
    dialog.showModal();
    document.body.style.overflow = "hidden";
    article.scrollTop = 0;
    $("close-post").focus({ preventScroll: true });
  }
  function closePost() { dialog.close(); }
  $("open-post").addEventListener("click", openPost);
  dialog.addEventListener("close", () => {
    document.body.style.overflow = "";
    $("open-post").focus({ preventScroll: true });
  });
  dialog.addEventListener("click", (event) => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right ||
        event.clientY < rect.top || event.clientY > rect.bottom) closePost();
  });
  const scrollBehavior = () => matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
  $("scroll-top").addEventListener("click", () => article.scrollTo({ top: 0, behavior: scrollBehavior() }));
  $("scroll-bottom").addEventListener("click", () => article.scrollTo({ top: article.scrollHeight, behavior: scrollBehavior() }));

  let rating = readPreference("rating");
  function renderRating() {
    $("rate-up").setAttribute("aria-pressed", String(rating === "up"));
    $("rate-down").setAttribute("aria-pressed", String(rating === "down"));
    const likes = post.likes + (rating === "up" ? 1 : 0);
    ["rating-count", "feed-rating-count"].forEach((id) => {
      $(id).textContent = String(likes);
    });
  }
  ["up", "down"].forEach((direction) => {
    $(`rate-${direction}`).addEventListener("click", () => {
      rating = rating === direction ? "" : direction;
      renderRating();
      savePreference("rating", rating);
      notify(rating ? "Reaction saved locally. No vote was sent to Steam." : "Local reaction removed.");
    });
  });
  renderRating();
  ["favorite", "follow"].forEach((id) => {
    let active = readPreference(id) === "true";
    const render = () => {
      $(id).setAttribute("aria-pressed", String(active));
      if (id === "follow") $(id).textContent = active ? "Following" : "Follow";
    };
    render();
    $(id).addEventListener("click", () => {
      active = !active;
      render();
      savePreference(id, String(active));
      notify("Preference saved locally. Your Steam account has not been changed.");
    });
  });
  $("links-toggle").addEventListener("click", () => {
    const expanded = $("links-toggle").getAttribute("aria-expanded") !== "true";
    $("links-toggle").setAttribute("aria-expanded", String(expanded));
    $("game-links").hidden = !expanded;
  });
  document.addEventListener("click", (event) => {
    if (!event.target.closest(".links-menu")) {
      $("game-links").hidden = true;
      $("links-toggle").setAttribute("aria-expanded", "false");
    }
  });
  $("share-post").addEventListener("click", async () => {
    const url = new URL(location.href);
    url.hash = "announcement";
    if (navigator.clipboard && location.protocol !== "file:") {
      try {
        await navigator.clipboard.writeText(url.href);
        notify("Announcement link copied.");
        return;
      } catch (error) {
        console.warn("Clipboard access failed; showing the copyable link.", error);
      }
    }
    $("share-panel").hidden = false;
    $("share-url").value = url.href;
    $("share-url").focus({ preventScroll: true });
    $("share-url").select();
    $("share-panel").scrollIntoView({ behavior: scrollBehavior(), block: "nearest" });
    notify("Copy the selected link to share this announcement.");
  });
  openPost();
})();
