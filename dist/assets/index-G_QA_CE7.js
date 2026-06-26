(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),e.crossOrigin===`use-credentials`?t.credentials=`include`:e.crossOrigin===`anonymous`?t.credentials=`omit`:t.credentials=`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})(),document.querySelector(`#app`).innerHTML=`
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
`;var e=document.querySelector(`#api-message`),t=document.querySelector(`#load-api`);async function n(){e.textContent=`Loading API data...`,t.disabled=!0;try{let t=Math.floor(Math.random()*20)+1,n=await fetch(`https://jsonplaceholder.typicode.com/posts/${t}`);if(!n.ok)throw Error(`API request failed`);e.textContent=(await n.json()).title}catch{e.textContent=`Could not load API data. Please try again.`}finally{t.disabled=!1}}t.addEventListener(`click`,n);var r=document.querySelector(`#pin-form`),i=document.querySelector(`#image-file`),a=document.querySelector(`#image-url`),o=document.querySelector(`#pin-board`),s=document.querySelector(`#board-status`),c=`user-pin-board-images`,l=JSON.parse(localStorage.getItem(c)||`[]`);function u(){localStorage.setItem(c,JSON.stringify(l))}function d(){o.innerHTML=``,s.hidden=l.length>0,l.forEach((e,t)=>{let n=document.createElement(`article`);n.className=`pin-card`;let r=document.createElement(`img`);r.src=e.src,r.alt=e.name||`User image ${t+1}`;let i=document.createElement(`button`);i.type=`button`,i.textContent=`Remove`,i.addEventListener(`click`,()=>{l.splice(t,1),u(),d()}),n.append(r,i),o.append(n)})}function f(e,t){l.unshift({src:e,name:t}),u(),d()}function p(e){return new Promise((t,n)=>{let r=new FileReader;r.addEventListener(`load`,()=>t(r.result)),r.addEventListener(`error`,n),r.readAsDataURL(e)})}r.addEventListener(`submit`,async e=>{e.preventDefault();let t=i.files[0],n=a.value.trim();if(t){f(await p(t),t.name),i.value=``,a.value=``;return}n&&(f(n,`Image from URL`),a.value=``)}),d();