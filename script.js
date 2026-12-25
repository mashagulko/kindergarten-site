(() => {
  const imageViewer = document.querySelector("#photo-viewer");
  const viewerImage = imageViewer?.querySelector(".viewer-image");
  const viewerCaption = imageViewer?.querySelector(".viewer-caption");
  const closeButton = imageViewer?.querySelector(".viewer-close");
  let lastPhotoButton = null;

  function loadData(name) {
    const data = window.kindergartenSiteData?.[name];
    if (!data) throw new Error(`Нет данных для раздела ${name}`);
    return data;
  }

  function showMessage(container, message) {
    const paragraph = document.createElement("p");
    paragraph.className = "empty-state";
    paragraph.textContent = message;
    container.replaceChildren(paragraph);
  }

  function createPhotoButton(photo, context) {
    const button = document.createElement("button");
    button.className = "photo-button";
    button.type = "button";
    button.setAttribute("aria-label", `Открыть фотографию: ${photo.alt || context}`);

    const image = document.createElement("img");
    image.src = photo.src;
    image.alt = photo.alt || context;
    image.loading = "lazy";
    image.decoding = "async";
    button.append(image);
    return button;
  }

  function appendPhotoGrid(parent, photos, context) {
    if (!photos?.length) return;
    const grid = document.createElement("div");
    grid.className = "photo-grid";
    photos.forEach((entry) => {
      const photo = typeof entry === "string" ? { src: entry, alt: context } : entry;
      grid.append(createPhotoButton(photo, context));
    });
    parent.append(grid);
  }

  function appendVideoGrid(parent, videos) {
    if (!videos?.length) return;
    const grid = document.createElement("div");
    grid.className = "video-grid";

    videos.forEach((entry) => {
      const videoInfo = typeof entry === "string" ? { src: entry, title: "Видео события" } : entry;
      const figure = document.createElement("figure");
      figure.className = "video-card";

      const video = document.createElement("video");
      video.src = videoInfo.src;
      video.controls = true;
      video.preload = "metadata";
      video.playsInline = true;
      video.setAttribute("aria-label", videoInfo.title);
      figure.append(video);

      const caption = document.createElement("figcaption");
      caption.textContent = videoInfo.title;
      figure.append(caption);
      grid.append(figure);
    });

    parent.append(grid);
  }

  function renderEvents() {
    const container = document.querySelector("#events-container");
    if (!container) return;

    try {
      const events = loadData("events");
      events.sort((left, right) => right.date.localeCompare(left.date));

      events.forEach((event) => {
        const card = document.createElement("article");
        card.className = "event-card";

        const title = document.createElement("h3");
        title.textContent = event.title;
        card.append(title);

        const date = document.createElement("time");
        date.className = "event-date";
        date.dateTime = event.date;
        date.textContent = new Intl.DateTimeFormat("ru-RU", {
          day: "numeric",
          month: "long",
          year: "numeric"
        }).format(new Date(`${event.date}T12:00:00`));
        card.append(date);

        const description = document.createElement("p");
        description.textContent = event.description;
        card.append(description);

        appendPhotoGrid(card, event.photos, event.title);
        appendVideoGrid(card, event.videos);
        container.append(card);
      });
    } catch (error) {
      showMessage(container, "События временно не загрузились. Попробуйте открыть страницу позже.");
    }
  }

  function renderGallery() {
    const container = document.querySelector("#gallery-container");
    if (!container) return;

    try {
      const photos = loadData("gallery");
      photos.forEach((photo) => {
        const card = document.createElement("article");
        const photoList = photo.photos || (photo.src ? [photo] : []);
        const videos = photo.videos || [];
        card.className = `photo-card${photoList.length > 1 ? " photo-album" : ""}`;

        if (photoList.length === 1) {
          card.append(createPhotoButton(photoList[0], photo.title));
        } else if (photoList.length > 1) {
          appendPhotoGrid(card, photoList, photo.title);
        }
        appendVideoGrid(card, videos);

        const caption = document.createElement("p");
        caption.className = "photo-caption";
        caption.textContent = photo.title;
        card.append(caption);
        container.append(card);
      });
    } catch (error) {
      showMessage(container, "Фотографии временно не загрузились. Попробуйте открыть страницу позже.");
    }
  }

  function renderInformation() {
    const container = document.querySelector("#info-container");
    if (!container) return;

    try {
      const sections = loadData("info");
      sections.forEach((section) => {
        const card = document.createElement("article");
        card.className = "info-card";

        const title = document.createElement("h2");
        title.textContent = section.title;
        card.append(title);

        const description = document.createElement("p");
        description.textContent = section.description;
        card.append(description);

        appendPhotoGrid(card, section.photos, section.title);
        appendVideoGrid(card, section.videos);
        container.append(card);
      });
    } catch (error) {
      showMessage(container, "Памятки временно не загрузились. Попробуйте открыть страницу позже.");
    }
  }

  function closeViewer() {
    if (!imageViewer?.classList.contains("is-open")) return;
    imageViewer.classList.remove("is-open");
    imageViewer.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    lastPhotoButton?.focus();
  }

  document.addEventListener("click", (event) => {
    const button = event.target.closest(".photo-button");
    if (button && imageViewer && viewerImage && viewerCaption) {
      const image = button.querySelector("img");
      if (!image) return;
      lastPhotoButton = button;
      viewerImage.src = image.src;
      viewerImage.alt = image.alt;
      viewerCaption.textContent = image.alt;
      imageViewer.classList.add("is-open");
      imageViewer.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
      closeButton?.focus();
      return;
    }

    if (event.target === imageViewer || event.target === closeButton) closeViewer();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeViewer();
  });

  renderEvents();
  renderGallery();
  renderInformation();
})();
