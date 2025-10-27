(() => {
  const input = document.getElementById('search-input');
  const photoBtn = document.getElementById('photo-btn');
  const photoInput = document.getElementById('photo-input');
  const previewWrap = document.getElementById('image-preview');
  const previewImg = document.getElementById('preview-img');
  const usePhotoBtn = document.getElementById('use-photo');
  const removePhotoBtn = document.getElementById('remove-photo');
  const micBtn = document.getElementById('mic-btn');

  // Photo upload flow
  photoBtn.addEventListener('click', () => photoInput.click());
  photoInput.addEventListener('change', async (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      previewImg.src = reader.result;
      previewWrap.hidden = false;
    };
    reader.readAsDataURL(file);
    // Optionally auto-run an image search placeholder:
    // await performImageSearch(file);
  });

  removePhotoBtn.addEventListener('click', () => {
    previewImg.src = '';
    previewWrap.hidden = true;
    photoInput.value = '';
  });

  usePhotoBtn.addEventListener('click', async () => {
    // If you want to send image to server or ML endpoint:
    const file = photoInput.files && photoInput.files[0];
    if (!file) return;
    // Provide a hook: performImageSearch(file)
    performImageSearch(file);
  });

  async function performImageSearch(fileOrDataUrl) {
    // Place implementation here to call your backend / ML service.
    // Example: upload to /api/search-by-image as FormData
    const fd = new FormData();
    fd.append('photo', fileOrDataUrl);
    // show loading UI if needed
    try {
      const res = await fetch('/api/search-by-image', { method: 'POST', body: fd });
      const json = await res.json();
      // handle results (populate search results list and pan map)
      console.log('image search results', json);
    } catch (err) {
      console.error('Image search failed', err);
    }
  }

  // Microphone / Speech-to-text (toggle)
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition || null;
  let recognition = null;
  let listening = false;
  if (SpeechRecognition) {
    recognition = new SpeechRecognition();
    recognition.lang = 'en-US';
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.addEventListener('result', (e) => {
      const transcript = Array.from(e.results).map(r => r[0].transcript).join(' ');
      input.value = transcript;
      // Optionally auto-submit
      performTextSearch(transcript);
    });

    recognition.addEventListener('end', () => {
      listening = false;
      micBtn.classList.remove('active');
      micBtn.setAttribute('aria-pressed', 'false');
    });
  } else {
    micBtn.title = 'Voice search not supported';
    micBtn.setAttribute('aria-disabled', 'true');
  }

  micBtn.addEventListener('click', () => {
    if (!recognition) return;
    if (listening) {
      recognition.stop();
    } else {
      try {
        recognition.start();
        listening = true;
        micBtn.classList.add('active');
        micBtn.setAttribute('aria-pressed', 'true');
      } catch (err) {
        console.error('Speech recognition start failed', err);
      }
    }
  });

  // Minimal text search hook
  async function performTextSearch(query) {
    if (!query || !query.trim()) return;
    
    // Add to search history
    if (window.addToSearchHistory) {
      window.addToSearchHistory(query);
    }
    
    // Replace with your search endpoint or map search handler
    console.log('searching for:', query);
    
    // Search building by name on map
    if (window.searchBuildingByName) {
      window.searchBuildingByName(query);
    }
    // Example: fetch('/api/search?q=' + encodeURIComponent(query))
  }

  // submit on Enter in input
  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      performTextSearch(input.value);
    }
  });

})();