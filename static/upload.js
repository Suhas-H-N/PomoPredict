(() => {
  const form = document.getElementById("upload-form");
  const input = document.getElementById("image-input");
  const dropZone = document.getElementById("drop-zone");
  const previews = document.getElementById("image-previews");

  if (!form || !input || !dropZone || !previews) return;

  function renderPreviews(files) {
    previews.replaceChildren();

    Array.from(files).forEach((file) => {
      if (!file.type.startsWith("image/")) return;
      const url = URL.createObjectURL(file);
      const image = document.createElement("img");
      image.className = "image-preview";
      image.src = url;
      image.alt = file.name;
      image.addEventListener("load", () => URL.revokeObjectURL(url), { once: true });
      previews.appendChild(image);
    });
  }

  input.addEventListener("change", () => renderPreviews(input.files));

  ["dragenter", "dragover"].forEach((eventName) => {
    dropZone.addEventListener(eventName, (event) => {
      event.preventDefault();
      dropZone.classList.add("is-dragging");
    });
  });

  ["dragleave", "drop"].forEach((eventName) => {
    dropZone.addEventListener(eventName, (event) => {
      event.preventDefault();
      dropZone.classList.remove("is-dragging");
    });
  });

  dropZone.addEventListener("drop", (event) => {
    if (!event.dataTransfer || !event.dataTransfer.files.length) return;
    const transfer = new DataTransfer();
    Array.from(event.dataTransfer.files).forEach((file) => transfer.items.add(file));
    input.files = transfer.files;
    renderPreviews(input.files);
  });
})();
