fetch('database/data.json')
.then(response => response.json())
.then(data => {
    const weeklyNews = data.weeklyNews;
    const newsOutput = document.querySelector('.side-news');

    weeklyNews.forEach(weeklyNews => {
        const newsCard = document.createElement('div');
        newsCard.className = 'news-card clear';
        newsCard.innerHTML = `
            <div class="news-left">
                <img src = "${weeklyNews.poster}" class="poster" />
            </div>
            <div class="news-right">
                <h3>${weeklyNews.title}</h3>
                <p>${weeklyNews.description}</p>
                <ul>
                    <li class="shadow">${weeklyNews.venue}</li>
                    <li class="shadow">${weeklyNews.date}</li>
                </ul>
            </div>
        `;

        newsOutput.appendChild(newsCard);
    });
})

.catch(error => console.error("Error fetching data:", error))