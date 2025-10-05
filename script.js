const apiKey = '4prDB6GjfaYE4wrark0symmImtrqxR3ceJLmkt0Y'; // Replace with your NASA API key
const apodTitle = document.getElementById('apod-title');
const apodImage = document.getElementById('apod-image');
const apodObject = document.getElementById('apod-object');
const apodDescription = document.getElementById('apod-description');
const searchBtn = document.getElementById('search-btn');
const apodDate = document.getElementById('apod-date');
const searchList = document.getElementById('search-list');

// Load previous searches from localStorage
let previousSearches = JSON.parse(localStorage.getItem('apodSearches')) || [];
updateSearchList();

// Fetch APOD by date
async function fetchAPOD(date) {
    const url = `https://api.nasa.gov/planetary/apod?api_key=${apiKey}&date=${date}`;
    try {
        const response = await fetch(url);
        const data = await response.json();

        apodTitle.textContent = `Picture On ${data.date}`;
        apodImage.src = data.url;
        apodObject.textContent = data.title;
        apodDescription.textContent = data.explanation;

        // Save to local storage
        saveSearch(date, data.url);
    } catch (error) {
        console.error('Error fetching APOD:', error);
        alert('Failed to fetch APOD. Try another date.');
    }
}

// Save search in local storage
function saveSearch(date, imageUrl) {
    const existing = previousSearches.find(item => item.date === date);
    if (!existing) {
        previousSearches.push({ date, imageUrl });
        localStorage.setItem('apodSearches', JSON.stringify(previousSearches));
        updateSearchList();
    }
}

// Update the previous searches list
function updateSearchList() {
    searchList.innerHTML = '';
    previousSearches.forEach(item => {
        const li = document.createElement('li');
        const a = document.createElement('a');
        a.href = '#';
        a.textContent = item.date;
        a.addEventListener('click', () => {
            apodImage.src = item.imageUrl;
            apodTitle.textContent = `Picture On ${item.date}`;
            apodDate.value = item.date;
        });
        li.appendChild(a);
        searchList.appendChild(li);
    });
}

// Event listener for search
searchBtn.addEventListener('click', () => {
    if (apodDate.value) {
        fetchAPOD(apodDate.value);
    }
});
