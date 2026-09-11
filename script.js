const API_KEY = '4662a51820fd4617a4515c7e49e7f268';
const LOCAL_URL = "https://newsapi.org/v2/everything?q=";

window.addEventListener('load', () => fetchNews("India"));

function reload() {
    window.location.reload();
}

async function fetchNews(query) {
    let res;
    const isLocal = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1' || window.location.protocol === 'file:';
    
    if (isLocal) {
        // Local environment: Fetch directly from NewsAPI
        res = await fetch(`${LOCAL_URL}${query}&apiKey=${API_KEY}`);
    } else {
        // Production (Netlify): Fetch via Serverless Function to avoid CORS issues
        res = await fetch(`/.netlify/functions/fetchNews?q=${query}`);
    }
    
    const data = await res.json();
    bindData(data.articles);
}

function bindData(articles) {
    const cardsContainer = document.getElementById('cards-container');
    const newsCardTemplate = document.getElementById('template-news-card');

    cardsContainer.innerHTML = '';

    articles.forEach(article => {
        if (!article.urlToImage) return;

        const cardClone = newsCardTemplate.content.cloneNode(true);
        fillDataInCard(cardClone, article);
        cardsContainer.appendChild(cardClone);
    });
}

function fillDataInCard(cardClone, article) {
    const newsImg = cardClone.querySelector('#news-img');
    const newsTitle = cardClone.querySelector('#news-title');
    const newsSource = cardClone.querySelector('#news-source');
    const newsDesc = cardClone.querySelector('#news-desc');

    newsImg.src = article.urlToImage;
    newsTitle.innerHTML = article.title;
    newsDesc.innerHTML = article.description;

    const date = new Date(article.publishedAt).toLocaleString("en-US", { timeZone: "Asia/Jakarta" });
    newsSource.innerHTML = `${article.source.name} ㆍ ${date}`;

    cardClone.firstElementChild.addEventListener('click', () => {
        window.open(article.url, "_blank");
    });
}

let curSelectedNav = null;
const navContainer = document.getElementById("nav-menu-container");
const hamburger = document.getElementById('hamburger');

function closeMobileMenu() {
    navContainer.classList.remove('active');
    hamburger.classList.remove('fa-xmark');
    hamburger.classList.add('fa-bars');
}

function onNavItemClick(id) {
    fetchNews(id);
    const navItem = document.getElementById(id);
    curSelectedNav?.classList.remove('active');
    curSelectedNav = navItem;
    curSelectedNav.classList.add('active');
    
    closeMobileMenu(); 
}

const searchButton = document.getElementById('search-button');
const searchText = document.getElementById('search-text');

searchButton.addEventListener('click', () => {
    const query = searchText.value;
    if (!query) return;
    fetchNews(query);

    curSelectedNav?.classList.remove('active');
    curSelectedNav = null;
    
    closeMobileMenu(); 
});

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('fa-bars');
    hamburger.classList.toggle('fa-xmark');
    navContainer.classList.toggle('active');
});