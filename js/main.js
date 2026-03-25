/* =============================================
   NUSANTARA STORIES — Flipbook Logic
   ============================================= */

let currentIndex = 0;

function setupBook() {
  const storyPages = document.querySelectorAll('.story-page');
  const totalPages = storyPages.length;

  storyPages.forEach((page, idx) => {
    page.style.zIndex = totalPages - idx;
  });
  
  const totalDisplay = document.getElementById('total-pages');
  if (totalDisplay) totalDisplay.innerText = totalPages;
  updateUI();
}

function nextPage() {
  const storyPages = document.querySelectorAll('.story-page');
  const totalPages = storyPages.length;

  if (currentIndex < totalPages - 1) {
    const pageToFlip = storyPages[currentIndex];
    pageToFlip.classList.add('flipped');
    
    setTimeout(() => {
      pageToFlip.style.zIndex = currentIndex;
    }, 400);

    currentIndex++;
    updateUI();
  }
}

function prevPage() {
  const storyPages = document.querySelectorAll('.story-page');
  const totalPages = storyPages.length;

  if (currentIndex > 0) {
    currentIndex--;
    const pageToUnflip = storyPages[currentIndex];
    
    pageToUnflip.style.zIndex = totalPages - currentIndex;
    pageToUnflip.classList.remove('flipped');
    
    updateUI();
  }
}

function updateUI() {
  const storyPages = document.querySelectorAll('.story-page');
  const totalPages = storyPages.length;
  const currentDisplay = document.getElementById('current-page');
  const progressFill = document.getElementById('progress-fill');

  if (currentDisplay) {
    currentDisplay.innerText = currentIndex + 1;
  }

  if (progressFill && totalPages > 0) {
    const percentage = ((currentIndex + 1) / totalPages) * 100;
    progressFill.style.width = percentage + '%';
  }
}

function goBack() {
  document.getElementById('flipbook-page').classList.remove('active');
  document.getElementById('map-page').classList.add('active');
  currentIndex = 0;
}

/* =============================================
   STORY DATABASE & LOADING
   ============================================= */

/* Update the 'stories' object in main.js */
const stories = {
    sumut: {
        pages: ['sumut-cover', 'sumut-page1', 'sumut-page2', 'sumut-page3', 'sumut-page4', 'sumut-page5', 'sumut-page6', 'sumut-page7']
    },
    papua: {
        pages: ['papua-cover', 'papua-page1', 'papua-page2', 'papua-page3', 'papua-page4', 'papua-page5', 'papua-page6', 'papua-page7']
    },
    jateng: {
        pages: ['jateng-cover', 'jateng-page1', 'jateng-page2', 'jateng-page3', 'jateng-page4', 'jateng-page5', 'jateng-page6', 'jateng-page7', 'jateng-page8']
    },
    sumbar: {
        pages: ['sumbar-cover', 'sumbar-page1', 'sumbar-page2', 'sumbar-page3', 'sumbar-page4', 'sumbar-page5', 'sumbar-page6']
    },
    kalbar: {
        // This matches the .kalbar classes in your CSS
        pages: [
            'kalbar-cover', 'kalbar-page1', 'kalbar-page2', 
            'kalbar-page3', 'kalbar-page4', 'kalbar-page5', 'kalbar-page6'
        ]
    }
};

function openStory(region) {
    const storyData = stories[region];
    const container = document.getElementById('book-container');
    
    container.innerHTML = ''; // Clear old pages
    
    storyData.pages.forEach((pageClass, index) => {
        const pageDiv = document.createElement('div');
        pageDiv.className = `story-page ${pageClass}`; 
        container.appendChild(pageDiv);
    });

    document.getElementById('map-page').classList.remove('active');
    document.getElementById('flipbook-page').classList.add('active');
    
    currentIndex = 0;
    setupBook(); // Initialize the new pages
}