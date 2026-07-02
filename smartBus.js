//   search bar

(function () {
  const input = document.getElementById('search');
  const resultsBox = document.getElementById('results');
  const items = Array.from(resultsBox.querySelectorAll('.result-item'));
  const searchBtn = document.getElementById('searchBtn');
  const searchContainer = document.querySelector('.search-container');

  let currentIndex = -1;

  // show/hide helper
  function showResults(show) {
    resultsBox.style.display = show ? 'flex' : 'none';
    searchContainer.setAttribute('aria-expanded', show ? 'true' : 'false');
  }

  // filter items based on query
  function filter(query) {
    query = (query || '').trim().toLowerCase();
    if (!query) {
      // show all when empty (optional change: hide when empty)
      items.forEach(i => i.style.display = '');
      showResults(false); // hide when empty
      currentIndex = -1;
      updateActive();
      return;
    }
    let any = false;
    items.forEach(i => {
      const txt = i.textContent.trim().toLowerCase();
      if (txt.includes(query)) {
        i.style.display = '';
        any = true;
      } else {
        i.style.display = 'none';
      }
    });
    showResults(any);
    currentIndex = -1;
    updateActive();
  }

  // set active aria and visual
  function updateActive() {
    items.forEach((it, idx) => {
      if (idx === currentIndex && it.style.display !== 'none') {
        it.setAttribute('aria-selected', 'true');
        input.setAttribute('aria-activedescendant', 'result-' + idx);
        it.id = 'result-' + idx;
        // ensure visible
        it.scrollIntoView({ block: 'nearest' });
      } else {
        it.removeAttribute('aria-selected');
        if (it.id && it.id.startsWith('result-')) it.id = '';
      }
    });
  }

  // click a suggestion
  items.forEach((el, idx) => {
    el.addEventListener('click', () => {
      input.value = el.textContent.trim();
      showResults(false);
      currentIndex = idx;
      updateActive();
      // optionally immediately navigate:
      // navigateTo(el.dataset.link);
    });
  });

  // navigation helper
  function navigateTo(link) {
    if (!link) return;
    // open in same tab
    window.location.href = link;
  }

  // Find best match by exact text or first matching suggestion
  function pickBestMatch(query) {
    query = (query || '').trim().toLowerCase();
    if (!query) return null;
    // try exact match first
    for (const it of items) {
      if (it.textContent.trim().toLowerCase() === query) return it;
    }
    // else first partial match
    for (const it of items) {
      if (it.textContent.trim().toLowerCase().includes(query)) return it;
    }
    return null;
  }

  // Go button action
  searchBtn.addEventListener('click', () => {
    const q = input.value.trim();
    // if currently highlighted item:
    const highlighted = items.find((it, idx) => idx === currentIndex && it.style.display !== 'none');
    if (highlighted) {
      navigateTo(highlighted.dataset.link);
      return;
    }
    // else try to match by text
    const matched = pickBestMatch(q);
    if (matched) {
      navigateTo(matched.dataset.link);
      return;
    }
    // fallback: if input looks like a link, go to it, else show message
    if (q) {
      // try to open q as path if ends with .html
      if (q.endsWith('.html')) {
        navigateTo(q);
      } else {
        alert('No exact match found for "' + q + '". Please select from suggestions.');
      }
    } else {
      alert('Please enter a location or choose from suggestions.');
    }
  });

  // input typing behaviour
  input.addEventListener('input', (e) => {
    filter(e.target.value);
  });

  // keyboard navigation: ArrowDown, ArrowUp, Enter, Escape
  input.addEventListener('keydown', (e) => {
    const visibleItems = items.filter(i => i.style.display !== 'none');
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      // move to next visible
      if (visibleItems.length === 0) return;
      // find index in items (currentIndex may point to an invisible one)
      let currentVisibleIndex = visibleItems.indexOf(items[currentIndex]);
      currentVisibleIndex = Math.max(currentVisibleIndex, -1);
      let next = currentVisibleIndex + 1;
      if (next >= visibleItems.length) next = 0;
      // set currentIndex to index of that visible item in items array
      currentIndex = items.indexOf(visibleItems[next]);
      updateActive();
      showResults(true);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (visibleItems.length === 0) return;
      let currentVisibleIndex = visibleItems.indexOf(items[currentIndex]);
      currentVisibleIndex = Math.max(currentVisibleIndex, visibleItems.length); // -1 -> wrap
      let next = currentVisibleIndex - 1;
      if (next < 0) next = visibleItems.length - 1;
      currentIndex = items.indexOf(visibleItems[next]);
      updateActive();
      showResults(true);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      // if active suggestion -> navigate, else try to match
      const active = items[currentIndex];
      if (active && active.style.display !== 'none') {
        navigateTo(active.dataset.link);
        return;
      }
      const matched = pickBestMatch(input.value.trim());
      if (matched) {
        navigateTo(matched.dataset.link);
        return;
      }
      // else no match
      alert('No match found. Please select a suggestion.');
    } else if (e.key === 'Escape') {
      showResults(false);
    }
  });

  // clicking outside hides suggestions
  document.addEventListener('click', (ev) => {
    if (!searchContainer.contains(ev.target)) {
      showResults(false);
    }
  });

  // Accessibility: prevent lost focus on clicking scrollbar etc.
  resultsBox.addEventListener('mousedown', (ev) => {
    ev.preventDefault();
  });

  // Initialization: hide suggestions
  showResults(false);
})();
//  NAV BAR

var navlink = document.getElementById("navlink");
function showMenue() {
  navlink.style.right = "0";
}
function hideMenu() {
  navlink.style.right = "-200px";
}

// POP UP
const PLACES_DATA = {
  "KULITHALAI": {
img:"image/logo.jpg",
details:`<div class="container-head">
         <h3>A9-BUS(Kulithalai)</h3>
        </div>
    img:"image/logo3.png"`,
    details: `
         
        <div class="container-table">
        <table class="location-table">
            <thead>
                <tr>
                    <th colspan="2">Bus</th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td>Route</td>
                    <td>Kulithalai - College</td>
                </tr>
                <tr>
                    <td>Depautre Time(AM)</td>
                    <td>7.20AM</td>
                </tr>
                <tr>
                    <td>Arival Time (AM)</td>
                    <td>8.40AM</td>
                </tr>
                <tr>
                    <td>Depature Time (PM)</td>
                    <td>5.15PM</td>
                </tr>
                <tr>
                    <td>Arival Time (PM)</td>
                    <td>6.30PM</td>
                </tr>
                <tr>
                <td>Driver Name</td>
                <td> Naveen</td>
                </tr>
                <tr>
                <td>Driver Ph.No.</td>
                <td>9360603662</td>
                </tr>
            </tbody>
        </table>
 </div>
  <div class="button-section">
   <a href="http://10.160.8.18/"> <button>Find Location</button></a>
    </div>`
  },
  "KARUR": {
    
details:`<div class="container-head">
         <h3>A9-BUS(Kulithalai)</h3>
        </div>
    img: "image/logo.jpg"`,
    details: `
         
        <div class="container-table">
        <table class="location-table">
            <thead>
                <tr>
                    <th colspan="2">Bus</th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td>Route</td>
                    <td>Karur - College</td>
                </tr>
                <tr>
                    <td>Depautre Time(AM)</td>
                    <td>7.20AM</td>
                </tr>
                <tr>
                    <td>Arival Time (AM)</td>
                    <td>8.40AM</td>
                </tr>
                <tr>
                    <td>Depature Time (PM)</td>
                    <td>5.15PM</td>
                </tr>
                <tr>
                    <td>Arival Time (PM)</td>
                    <td>6.30PM</td>
                </tr>
                <tr>
                <td>Driver Name</td>
                <td>Anand</td>
                </tr>
                <tr>
                <td>Driver Ph.No.</td>
                <td>9360603662</td>
                </tr>
            </tbody>
        </table>
</div>
<div class="button-section">
   <a href="http://10.160.8.18/"> <button>Find Location</button></a>
    </div>`
  },
   "TRICHY": {
    
details:`<div class="container-head">
         <h3>A9-BUS(Kulithalai)</h3>
        </div>
    img: "image/logo.jpg"`,
    details: `
         
        <div class="container-table">
        <table class="location-table">
            <thead>
                <tr>
                    <th colspan="2">Bus</th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td>Route</td>
                    <td>Trichy- College</td>
                </tr>
                <tr>
                    <td>Depautre Time(AM)</td>
                    <td>7.20AM</td>
                </tr>
                <tr>
                    <td>Arival Time (AM)</td>
                    <td>8.40AM</td>
                </tr>
                <tr>
                    <td>Depature Time (PM)</td>
                    <td>5.15PM</td>
                </tr>
                <tr>
                    <td>Arival Time (PM)</td>
                    <td>6.30PM</td>
                </tr>
                <tr>
                <td>Driver Name</td>
                <td>madhan</td>
                </tr>
                <tr>
                <td>Driver Ph.No.</td>
                <td>9360603662</td>
                </tr>
            </tbody>
        </table>
</div>
<div class="button-section">
   <a href="http://10.160.8.18/"> <button>Find Location</button></a>
    </div>`
  },
   "PETAVAITHALAI": {
    
details:`<div class="container-head">
         <h3>A9-BUS(Kulithalai)</h3>
        </div>
    img: "image/logo.jpg"`,
    details: `
         
        <div class="container-table">
        <table class="location-table">
            <thead>
                <tr>
                    <th colspan="2">Bus</th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td>Route</td>
                    <td>Petavathalai- College</td>
                </tr>
                <tr>
                    <td>Depautre Time(AM)</td>
                    <td>7.20AM</td>
                </tr>
                <tr>
                    <td>Arival Time (AM)</td>
                    <td>8.40AM</td>
                </tr>
                <tr>
                    <td>Depature Time (PM)</td>
                    <td>5.15PM</td>
                </tr>
                <tr>
                    <td>Arival Time (PM)</td>
                    <td>6.30PM</td>
                </tr>
                <tr>
                <td>Driver Name</td>
                <td>Anand</td>
                </tr>
                <tr>
                <td>Driver Ph.No.</td>
                <td>9360603662</td>
                </tr>
            </tbody>
        </table>
</div>
<div class="button-section">
   <a href="http://10.160.8.18/"> <button>Find Location</button></a>
    </div>`
  },
     "MUSIRI": {
    
details:`<div class="container-head">
         <h3>A9-BUS(Kulithalai)</h3>
        </div>
    img: "image/logo.jpg"`,
    details: `
         
        <div class="container-table">
        <table class="location-table">
            <thead>
                <tr>
                    <th colspan="2">Bus</th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td>Route</td>
                    <td>Musiri- College</td>
                </tr>
                <tr>
                    <td>Depautre Time(AM)</td>
                    <td>7.20AM</td>
                </tr>
                <tr>
                    <td>Arival Time (AM)</td>
                    <td>8.40AM</td>
                </tr>
                <tr>
                    <td>Depature Time (PM)</td>
                    <td>5.15PM</td>
                </tr>
                <tr>
                    <td>Arival Time (PM)</td>
                    <td>6.30PM</td>
                </tr>
                <tr>
                <td>Driver Name</td>
                <td>vasi</td>
                </tr>
                <tr>
                <td>Driver Ph.No.</td>
                <td>9360603662</td>
                </tr>
            </tbody>
        </table>
</div>
<div class="button-section">
   <a href="ahttp://10.160.8.18/"> <button>Find Location</button></a>
    </div>`
  },
     "KK.NAGAR": {
    
details:`<div class="container-head">
         <h3>A9-BUS(Kulithalai)</h3>
        </div>
    img: "image/logo.jpg"`,
    details: `
         
        <div class="container-table">
        <table class="location-table">
            <thead>
                <tr>
                    <th colspan="2">Bus</th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td>Route</td>
                    <td>KK Nagar- College</td>
                </tr>
                <tr>
                    <td>Depautre Time(AM)</td>
                    <td>7.20AM</td>
                </tr>
                <tr>
                    <td>Arival Time (AM)</td>
                    <td>8.40AM</td>
                </tr>
                <tr>
                    <td>Depature Time (PM)</td>
                    <td>5.15PM</td>
                </tr>
                <tr>
                    <td>Arival Time (PM)</td>
                    <td>6.30PM</td>
                </tr>
                <tr>
                <td>Driver Name</td>
                <td>Anand</td>
                </tr>
                <tr>
                <td>Driver Ph.No.</td>
                <td>9360603662</td>
                </tr>
            </tbody>
        </table>
</div>
<div class="button-section">
   <a href="http://10.160.8.18/"> <button>Find Location</button></a>
    </div>`
  },
     "TVS TOLLGATE": {
    
details:`<div class="container-head">
         <h3>A9-BUS(Kulithalai)</h3>
        </div>
    img: "image/logo.jpg"`,
    details: `
         
        <div class="container-table">
        <table class="location-table">
            <thead>
                <tr>
                    <th colspan="2">Bus</th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td>Route</td>
                    <td>TVS Tollgate- College</td>
                </tr>
                <tr>
                    <td>Depautre Time(AM)</td>
                    <td>7.20AM</td>
                </tr>
                <tr>
                    <td>Arival Time (AM)</td>
                    <td>8.40AM</td>
                </tr>
                <tr>
                    <td>Depature Time (PM)</td>
                    <td>5.15PM</td>
                </tr>
                <tr>
                    <td>Arival Time (PM)</td>
                    <td>6.30PM</td>
                </tr>
                <tr>
                <td>Driver Name</td>
                <td>Anand</td>
                </tr>
                <tr>
                <td>Driver Ph.No.</td>
                <td>9360603662</td>
                </tr>
            </tbody>
        </table>
</div>
<div class="button-section">
   <a href="http://10.160.8.18/"> <button>Find Location</button></a>
    </div>`
  },
};
  




const input = document.getElementById('search');
const resultsBox = document.getElementById('results');
const items = Array.from(resultsBox.querySelectorAll('.result-item'));
const overlay = document.getElementById('place-overlay');
const placeTitle = document.getElementById('place-title');
const placeDetails = document.getElementById('place-details');
const placeImg = document.getElementById('place-img');
const searchBtn = document.getElementById('searchBtn');
const closeBtn = document.getElementById('close-place-overlay');

function showResults(show) {
  resultsBox.style.display = show ? 'block' : 'none';
  input.setAttribute('aria-expanded', show ? 'true' : 'false');
}

// Filter suggestions as user types
input.addEventListener('input', e => {
  const val = e.target.value.trim().toUpperCase();
  let any = false;
  items.forEach(item => {
    if (item.textContent.trim().toUpperCase().includes(val)) {
      item.style.display = '';
      any = true;
    } else {
      item.style.display = 'none';
    }
  });
  showResults(any);
});

// Select suggestion on click
items.forEach(item => {
  item.addEventListener('click', () => {
    input.value = item.textContent.trim();
    showResults(false);
  });
});

// Show modal for place key
function showPlaceModal(key) {
  const data = PLACES_DATA[key];
  if (!data) {
    alert('No details found for "' + key + '". Please select from suggestions.');
    return;
  }
  placeTitle.textContent = data.title;
  placeDetails.innerHTML = data.details;
  placeImg.src = data.img;
  // placeImg.alt = ${data.title} image;
  overlay.style.display = 'flex';
}

// Close modal function
function closeModal() {
  overlay.style.display = 'none';
}

// Go button click handler
searchBtn.addEventListener('click', () => {
  const val = input.value.trim().toUpperCase();
  if (PLACES_DATA[val]) {
    showPlaceModal(val);
  } else {
    alert('Please enter a valid location or select from suggestions.');
  }
  showResults(false);
});

// Close modal by clicking on close button or outside content
closeBtn.addEventListener('click', closeModal);
overlay.addEventListener('click', e => {
  if (e.target === overlay) {
    closeModal();
  }
});

// Keyboard support for Enter and Escape keys
input.addEventListener('keydown', e => {
  if (e.key === 'Enter') {
    e.preventDefault();
    searchBtn.click();
  } else if (e.key === 'Escape') {
    closeModal();
    showResults(false);
  }
});


  (function(e,a,d,i,c,t=a.createElement(d)){e[c]=e[c]||function(){(e[c].q=e[c].q||[]).push(arguments)},t.src=i,t.async=1,a.body.insertAdjacentElement("beforeend",t)})(window,document,"script","https://widget.quickchat.ai/chat.js","_quickchat");
  _quickchat("host", "app.quickchat.ai");
  _quickchat("init", "bqopvm6kba");



//   async function textToSpeechWithElevenLabs(text) {
//   const response = await fetch("https://api.elevenlabs.io/v1/text-to-speech/aD6riP1btT197c6dACmy", {  // <--- Replace YOUR_VOICE_ID
//     method: "POST",
//     headers: {
//       "Content-Type": "application/json",
//       "xi-api-key": "sk_223d8976724ffcfc01cead2d8a800f89f5013586d93f8c53"                                                  // <--- Replace YOUR_ELEVENLABS_API_KEY
//     },
//     body: JSON.stringify({
//       "text": text,
//       "voice_settings": {
//         "stability": 0.5,
//         "similarity_boost": 0.75
//       }
//     })
//   });
//   const audioBlob = await response.blob();
//   const audioUrl = URL.createObjectURL(audioBlob);
//   const audio = new Audio(audioUrl);
//   audio.play();
// }

// function renderBotMessage(text) {
//     const chatArea = document.getElementById("chatArea"); // Your chat container
//     // Create message container
//     const messageDiv = document.createElement("div");
//     messageDiv.className = "chatbot-message";
    
//     // Create message text span
//     const messageSpan = document.createElement("span");
//     messageSpan.innerText = text;
//     messageSpan.className = "bot-text";
//     messageDiv.appendChild(messageSpan);

//     // Create speaker icon/button
//     const speakerBtn = document.createElement("button");
//     speakerBtn.innerHTML = "🔊"; // or use an <img src="...">
//     speakerBtn.className = "speaker-button";
//     // On click, speak the message text
//     speakerBtn.onclick = function() {
//         textToSpeechWithElevenLabs(text);
//     };
//     messageDiv.appendChild(speakerBtn);

//     // Add full message to chat area
//     chatArea.appendChild(messageDiv);
// }
