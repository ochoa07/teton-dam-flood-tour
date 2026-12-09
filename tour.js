const get = (id) => document.getElementById(id);
const stopName = (stop) => stop.name || "[Location name]";
const stopUrl = (stop, playAll = false) =>
  `stop.html?id=${encodeURIComponent(stop.id)}${playAll ? "&play=all" : ""}`;

function mapAddress(stop) {
  return stop.mapAddress || stop.location;
}

function placeMapSrc(address) {
  return `https://maps.google.com/maps?q=${encodeURIComponent(address)}&z=17&output=embed`;
}

function tourMapSrc() {
  const addresses = stops.map(mapAddress).filter(Boolean);
  if (!addresses.length) return "";
  if (addresses.length === 1) return placeMapSrc(addresses[0]);
  const start = addresses[0];
  const destination = addresses[addresses.length - 1];
  const waypoints = addresses.slice(1, -1);
  const daddr = waypoints.length ? `${waypoints.join(" to:")} to:${destination}` : destination;
  const params = new URLSearchParams({
    saddr: start,
    daddr,
    dirflg: "w",
    hl: "en",
    output: "embed",
  });
  return `https://maps.google.com/maps?${params}`;
}

function setPhoto(image, placeholder, source, alt) {
  if (source) image.src = source;
  else image.removeAttribute("src");
  image.alt = alt || "";
  image.hidden = !source;
  placeholder.hidden = Boolean(source);
}

function setCredit(element, credit) {
  element.replaceChildren();
  element.hidden = !credit;
  if (!credit) return;
  if (/^https?:\/\//i.test(credit)) {
    const link = document.createElement("a");
    link.href = credit;
    link.textContent = credit;
    element.append("Credited to: ", link);
    return;
  }
  element.textContent = credit;
}

function renderHome() {
  get("tour-location").textContent = tour.location;
  get("tour-about").textContent = tour.about;
  setPhoto(get("hero-image"), get("hero-placeholder"), tour.heroPhoto, tour.heroPhotoAlt);
  get("hero-credit").hidden = !tour.heroPhoto;
  const tourMap = get("tour-map");
  if (tourMap) tourMap.src = tourMapSrc();
}

function renderPerson(person) {
  const item = document.createElement("li");
  const name = document.createElement("strong");
  name.textContent = person.name;
  item.append(name);
  if (person.role) {
    const role = document.createElement("p");
    role.textContent = person.role;
    item.append(role);
  }
  if (person.phone) {
    const phone = document.createElement("p");
    phone.textContent = person.phone;
    item.append(phone);
  }
  if (person.email) {
    const email = document.createElement("p");
    email.textContent = person.email;
    item.append(email);
  }
  return item;
}

function renderCollaborators() {
  get("collaborator-intro").textContent = tour.collaboratorIntro;
  for (const collaborator of tour.collaborators) {
    get("collaborator-list").append(renderPerson(collaborator));
  }
  for (const contact of tour.contacts) {
    get("contact-list").append(renderPerson(contact));
  }
}

function renderStops() {
  const list = get("stop-list");
  if (!list) return;

  const count = stops.length;
  get("stop-count").textContent = `${count} ${count === 1 ? "stop" : "stops"} · ${tour.location}`;

  stops.forEach((stop, index) => {
    const item = document.createElement("li");
    const link = document.createElement("a");
    link.className = "stop-card";
    link.href = stopUrl(stop);

    const picture = document.createElement("span");
    picture.className = "card-picture";
    const placeholder = document.createElement("span");
    placeholder.textContent = "Historical photo";
    const image = document.createElement("img");
    setPhoto(image, placeholder, stop.photo, "");
    picture.append(placeholder, image);

    const text = document.createElement("span");
    const number = document.createElement("span");
    number.className = "label";
    number.textContent = `Stop ${index + 1}`;
    const name = document.createElement("strong");
    name.textContent = stopName(stop);
    const location = document.createElement("span");
    location.className = "location";
    location.textContent = stop.location || tour.location;
    text.append(number, name, location);

    const arrow = document.createElement("span");
    arrow.className = "card-arrow";
    arrow.textContent = "→";
    arrow.setAttribute("aria-hidden", "true");
    link.append(picture, text, arrow);
    item.append(link);
    list.append(item);
  });
}

function initStopPage() {
  const title = get("stop-title");
  const audio = get("stop-audio");
  const audioButton = get("audio-button");
  const restartButton = get("restart-button");
  const audioStatus = get("audio-status");
  const nextLink = get("stop-link");
  const prevLink = get("prev-link");
  let currentStop;
  let nextStop;
  let previousStop;
  let playAll;

  function updateAudioButton() {
    const playing = !audio.paused && !audio.ended;
    const label = playing ? "Pause audio" : "Play audio";
    audioButton.setAttribute("aria-label", label);
    get("audio-title").textContent = label;
    get("audio-icon").textContent = playing ? "❚❚" : "▶";
  }

  async function playAudio({ fromStart = false } = {}) {
    const stop = currentStop;
    if (!stop?.audio) {
      audioStatus.textContent = "Audio will be available here soon.";
      return;
    }

    audioStatus.textContent = "";
    if (fromStart && audio.readyState >= 1 && audio.currentTime > 0) {
      audio.currentTime = 0;
      await new Promise((resolve) => audio.addEventListener("seeked", resolve, { once: true }));
    }
    try {
      await audio.play();
    } catch (error) {
      if (stop !== currentStop || error.name === "AbortError") return;
      audioStatus.textContent = error.name === "NotAllowedError"
        ? "Press Play audio to start listening."
        : "This recording could not be played.";
    }
  }

  function renderStop({ focus = false } = {}) {
    const params = new URLSearchParams(location.search);
    const id = params.get("id");
    const index = id === null ? 0 : stops.findIndex((stop) => stop.id === id);
    currentStop = stops[index];
    previousStop = currentStop && index > 0 ? stops[index - 1] : undefined;
    nextStop = currentStop ? stops[index + 1] : undefined;
    playAll = params.get("play") === "all";

    audio.pause();
    audio.removeAttribute("src");
    audio.load();
    updateAudioButton();
    audioStatus.textContent = "";

    for (const elementId of ["stop-number", "stop-place", "stop-figure", "oral-history", "stop-map", "story"]) {
      get(elementId).hidden = !currentStop;
    }
    get("stop-message").hidden = Boolean(currentStop);
    get("stop-message").textContent = "Choose a location from All stops.";
    title.textContent = currentStop ? stopName(currentStop) : "Stop not found";
    document.title = `${title.textContent} · Flood History Tour`;
    nextLink.href = nextStop ? stopUrl(nextStop, playAll) : "stops.html";
    get("stop-link-text").textContent = nextStop ? "Next stop" : "All stops";
    prevLink.hidden = !previousStop;
    if (previousStop) prevLink.href = stopUrl(previousStop, playAll);

    if (currentStop) {
      get("stop-number").textContent = `Stop ${index + 1}`;
      get("stop-location").textContent = currentStop.location || tour.location;
      const stopMap = get("stop-map");
      stopMap.title = `Map of ${stopName(currentStop)}`;
      stopMap.src = placeMapSrc(mapAddress(currentStop));
      setPhoto(get("stop-photo"), get("photo-placeholder"), currentStop.photo, currentStop.photoAlt);
      get("photo-credit").textContent = currentStop.photoCredit || (currentStop.photo ? "" : "Photo credit");
      get("photo-credit").hidden = Boolean(currentStop.photo && !currentStop.photoCredit);
      get("stop-story").textContent = currentStop.story || "The story for this stop will be added here.";
      restartButton.hidden = !currentStop.audio;
      if (currentStop.audio) audio.src = currentStop.audio;
    }

    if (focus) {
      window.scrollTo(0, 0);
      title.focus({ preventScroll: true });
    }
  }

  function followTour(stop) {
    const url = stopUrl(stop, true);
    try {
      history.pushState(null, "", url);
    } catch {
      location.assign(url);
      return;
    }
    renderStop({ focus: true });
  }

  function isPlainClick(event) {
    return !event.defaultPrevented && event.button === 0 &&
      !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey;
  }

  audioButton.addEventListener("click", () => {
    if (audio.paused) void playAudio();
    else audio.pause();
  });

  restartButton.addEventListener("click", () => {
    void playAudio({ fromStart: true });
  });

  audio.addEventListener("play", updateAudioButton);
  audio.addEventListener("pause", updateAudioButton);
  audio.addEventListener("ended", () => {
    updateAudioButton();
    if (playAll && nextStop) followTour(nextStop);
    else if (playAll) audioStatus.textContent = "You’ve reached the end of the tour.";
  });

  nextLink.addEventListener("click", (event) => {
    if (!playAll || !nextStop || !isPlainClick(event)) return;
    event.preventDefault();
    followTour(nextStop);
  });

  prevLink.addEventListener("click", (event) => {
    if (!playAll || !previousStop || !isPlainClick(event)) return;
    event.preventDefault();
    followTour(previousStop);
  });

  window.addEventListener("popstate", () => renderStop({ focus: true }));
  renderStop();
}

for (const link of document.querySelectorAll("[data-play-all]")) {
  link.href = stops.length ? stopUrl(stops[0], true) : "stops.html";
}

switch (document.body.dataset.view) {
  case "home":
    renderHome();
    renderStops();
    break;
  case "list":
    renderStops();
    break;
  case "stop":
    initStopPage();
    break;
  case "collaborators":
    renderCollaborators();
    break;
}