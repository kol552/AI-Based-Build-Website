import "./style.css";

document.querySelector("#app").innerHTML = `
  <nav class="nav" aria-label="Primary navigation">
    <a class="brand-mark" href="#home" aria-label="Go to home">Izanami Board</a>
    <div class="nav-links">
      <a href="#home">Home</a>
      <a href="#image">Image</a>
    </div>
    <div class="audio-player" aria-label="Audio player">
      <span>Audio</span>
      <audio controls preload="none">
        <source src="/assets/wiv.mp3" type="audio/mpeg" />
        Your browser does not support the audio element.
      </audio>
    </div>
  </nav>

  <main>
    <section id="home" class="page">
      <p class="side-label">visual archive / personal board</p>
      <div class="home-layout">
        <p class="eyebrow">quiet image collection</p>
        <h1>Home</h1>
        <p class="intro">Build a focused image board, listen while you browse, and test a simple API interaction.</p>
        <div class="api-demo">
          <h2>Beginner API Demo</h2>
          <p id="api-message">Click the button to load a sample post from a public API.</p>
          <button id="load-api" type="button">Load API Data</button>
        </div>
      </div>
    </section>

    <section id="image" class="page">
      <div class="image-layout">
        <div class="section-heading">
          <p class="eyebrow">user-created gallery</p>
          <h1>Pin Board</h1>
          <p>Add your own images and arrange them into a clean visual wall.</p>
        </div>
        <form class="pin-form" id="pin-form">
          <label class="file-picker">
            Upload Image
            <input id="image-file" type="file" accept="image/*" />
          </label>
          <input id="image-url" type="url" placeholder="Paste image URL" />
          <button type="submit">Add Image</button>
        </form>
        <p class="board-status" id="board-status">Upload an image or paste an image URL to start your board.</p>
        <div class="pin-board" id="pin-board" aria-label="User image pin board">
        </div>
      </div>
    </section>
  </main>
`;

const apiMessage = document.querySelector("#api-message");
const loadApiButton = document.querySelector("#load-api");

async function loadApiData() {
  apiMessage.textContent = "Loading API data...";
  loadApiButton.disabled = true;

  try {
    const randomPostId = Math.floor(Math.random() * 20) + 1;
    const response = await fetch(`https://jsonplaceholder.typicode.com/posts/${randomPostId}`);

    if (!response.ok) {
      throw new Error("API request failed");
    }

    const post = await response.json();
    apiMessage.textContent = post.title;
  } catch (error) {
    apiMessage.textContent = "Could not load API data. Please try again.";
  } finally {
    loadApiButton.disabled = false;
  }
}

loadApiButton.addEventListener("click", loadApiData);

const pinForm = document.querySelector("#pin-form");
const imageFileInput = document.querySelector("#image-file");
const imageUrlInput = document.querySelector("#image-url");
const pinBoard = document.querySelector("#pin-board");
const boardStatus = document.querySelector("#board-status");
const storageKey = "user-pin-board-images";

let pins = JSON.parse(localStorage.getItem(storageKey) || "[]");

function savePins() {
  localStorage.setItem(storageKey, JSON.stringify(pins));
}

function renderPins() {
  pinBoard.innerHTML = "";
  boardStatus.hidden = pins.length > 0;

  pins.forEach((pin, index) => {
    const card = document.createElement("article");
    card.className = "pin-card";

    const image = document.createElement("img");
    image.src = pin.src;
    image.alt = pin.name || `User image ${index + 1}`;

    const removeButton = document.createElement("button");
    removeButton.type = "button";
    removeButton.textContent = "Remove";
    removeButton.addEventListener("click", () => {
      pins.splice(index, 1);
      savePins();
      renderPins();
    });

    card.append(image, removeButton);
    pinBoard.append(card);
  });
}

function addPin(src, name) {
  pins.unshift({
    src,
    name,
  });
  savePins();
  renderPins();
}

function readImageFile(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.addEventListener("load", () => resolve(reader.result));
    reader.addEventListener("error", reject);
    reader.readAsDataURL(file);
  });
}

pinForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const file = imageFileInput.files[0];
  const imageUrl = imageUrlInput.value.trim();

  if (file) {
    const imageData = await readImageFile(file);
    addPin(imageData, file.name);
    imageFileInput.value = "";
    imageUrlInput.value = "";
    return;
  }

  if (imageUrl) {
    addPin(imageUrl, "Image from URL");
    imageUrlInput.value = "";
  }
});

renderPins();
