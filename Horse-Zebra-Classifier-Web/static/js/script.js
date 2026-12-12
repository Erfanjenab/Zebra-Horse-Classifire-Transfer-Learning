const imageInput = document.getElementById("imageInput");
const dropzone = document.getElementById("dropzone");
const uploadContent = document.getElementById("uploadContent");
const previewWrap = document.getElementById("previewWrap");
const imagePreview = document.getElementById("imagePreview");
const fileName = document.getElementById("fileName");
const predictButton = document.getElementById("predictButton");
const clearButton = document.getElementById("clearButton");
const errorMessage = document.getElementById("errorMessage");
const emptyState = document.getElementById("emptyState");
const results = document.getElementById("results");

let selectedFile = null;
let previewUrl = null;

function showError(message) {
  errorMessage.textContent = message;
  errorMessage.classList.remove("hidden");
}

function clearError() {
  errorMessage.textContent = "";
  errorMessage.classList.add("hidden");
}

function setFile(file) {
  clearError();
  if (!file) return;

  const allowedTypes = ["image/jpeg", "image/png", "image/webp"];
  if (!allowedTypes.includes(file.type)) {
    showError("Please select a JPG, PNG, or WEBP image.");
    return;
  }
  if (file.size > 10 * 1024 * 1024) {
    showError("Image is too large. Maximum file size is 10 MB.");
    return;
  }

  selectedFile = file;
  if (previewUrl) URL.revokeObjectURL(previewUrl);
  previewUrl = URL.createObjectURL(file);
  imagePreview.src = previewUrl;
  fileName.textContent = file.name;
  uploadContent.classList.add("hidden");
  previewWrap.classList.remove("hidden");
  predictButton.disabled = false;
  clearButton.disabled = false;
  results.classList.add("hidden");
  emptyState.classList.remove("hidden");
}

imageInput.addEventListener("change", (event) => {
  setFile(event.target.files[0]);
});

["dragenter", "dragover"].forEach((eventName) => {
  dropzone.addEventListener(eventName, (event) => {
    event.preventDefault();
    dropzone.classList.add("drag-over");
  });
});

["dragleave", "drop"].forEach((eventName) => {
  dropzone.addEventListener(eventName, (event) => {
    event.preventDefault();
    dropzone.classList.remove("drag-over");
  });
});

dropzone.addEventListener("drop", (event) => {
  const file = event.dataTransfer.files[0];
  setFile(file);
});

clearButton.addEventListener("click", () => {
  selectedFile = null;
  imageInput.value = "";
  if (previewUrl) URL.revokeObjectURL(previewUrl);
  previewUrl = null;
  imagePreview.removeAttribute("src");
  previewWrap.classList.add("hidden");
  uploadContent.classList.remove("hidden");
  predictButton.disabled = true;
  clearButton.disabled = true;
  results.classList.add("hidden");
  emptyState.classList.remove("hidden");
  clearError();
});

function animateBar(element, value) {
  element.style.width = "0%";
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      element.style.width = `${value}%`;
    });
  });
}

function renderResults(data) {
  const horse = Number(data.horse);
  const zebra = Number(data.zebra);
  const isHorse = data.prediction === "Horse";
  const topScore = Math.max(horse, zebra);

  document.getElementById("predictionName").textContent = data.prediction;
  document.getElementById("predictionSymbol").textContent = isHorse ? "H" : "Z";
  document.getElementById("mainConfidence").textContent = `${topScore.toFixed(2)}%`;
  document.getElementById("horseValue").textContent = `${horse.toFixed(2)}%`;
  document.getElementById("zebraValue").textContent = `${zebra.toFixed(2)}%`;
  document.getElementById("horseLegend").textContent = `${horse.toFixed(2)}%`;
  document.getElementById("zebraLegend").textContent = `${zebra.toFixed(2)}%`;
  document.getElementById("donutTop").textContent = `${topScore.toFixed(1)}%`;

  animateBar(document.getElementById("horseBar"), horse);
  animateBar(document.getElementById("zebraBar"), zebra);

  const horseDegrees = horse * 3.6;
  document.getElementById("donutChart").style.background =
    `conic-gradient(#75a7ff 0deg ${horseDegrees}deg, #42d6a0 ${horseDegrees}deg 360deg)`;

  const banner = document.getElementById("predictionBanner");
  banner.style.borderColor = isHorse ? "rgba(117,167,255,.28)" : "rgba(66,214,160,.28)";
  document.getElementById("predictionSymbol").style.color = isHorse ? "#91b8ff" : "#69e5b7";

  emptyState.classList.add("hidden");
  results.classList.remove("hidden");
}

predictButton.addEventListener("click", async () => {
  if (!selectedFile) return;

  clearError();
  predictButton.disabled = true;
  predictButton.classList.add("loading");
  predictButton.querySelector(".button-label").textContent = "Analyzing image";

  const formData = new FormData();
  formData.append("image", selectedFile);

  try {
    const response = await fetch("/predict", { method: "POST", body: formData });
    const data = await response.json();

    if (!response.ok) throw new Error(data.error || "Something went wrong.");
    renderResults(data);
  } catch (error) {
    showError(error.message || "Could not connect to the prediction server.");
  } finally {
    predictButton.disabled = !selectedFile;
    predictButton.classList.remove("loading");
    predictButton.querySelector(".button-label").textContent = "Predict image";
  }
});
