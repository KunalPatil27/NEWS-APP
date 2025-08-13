const API_KEY = 'af969b14472e46b78da1809ae1c095c8'; // Replace with your NewsAPI key
const newsContainer = document.getElementById('newsContainer');
const searchInput = document.getElementById('searchInput');
const categoryButtons = document.querySelectorAll('.category');

window.addEventListener('load', () => {
  fetchNews('general');
});

categoryButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    fetchNews(btn.dataset.category);
  });
});

searchInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') {
    fetchNewsByQuery(searchInput.value);
  }
});

async function fetchNews(category = 'general') {
  const url = `https://newsapi.org/v2/top-headlines?country=us&category=${category}&apiKey=${API_KEY}`;
  const res = await fetch(url);
  const data = await res.json();
  renderArticles(data.articles);
}

async function fetchNewsByQuery(query) {
  const url = `https://newsapi.org/v2/everything?q=${encodeURIComponent(query)}&apiKey=${API_KEY}`;
  const res = await fetch(url);
  const data = await res.json();
  renderArticles(data.articles);
}

function renderArticles(articles) {
  newsContainer.innerHTML = '';
  if (articles.length === 0) {
    newsContainer.innerHTML = '<p>No news found.</p>';
    return;
  }

  articles.forEach(article => {
    const newsHTML = `
      <div class="article">
        <img src="${article.urlToImage || 'https://via.placeholder.com/300x180'}" alt="News Image" />
        <h2>${article.title}</h2>
        <p>${article.description || 'No description available.'}</p>
        <a href="${article.url}" target="_blank">Read More</a>
      </div>
    `;
    newsContainer.innerHTML += newsHTML;
  });
}
