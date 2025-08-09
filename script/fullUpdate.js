fetch('/database/programs.json')
.then(response => response.json())
.then(data => {
    const weeklyNews = data.weeklyUpdates || [];
    const newsOutput = document.querySelector('.weekly-news');

    weeklyNews.forEach(weeklyNews => {
        const newsCard = document.createElement('div');
        newsCard.className = 'new-news-card';
        newsCard.innerHTML = `
            <div class="left-panel">
                <img src = "${weeklyNews.poster}" />
            </div>
            <div class="right-panel">
                <h3>${weeklyNews.title}</h3>
                <p>${weeklyNews.description}</p>
                <ul>
                    <li>${weeklyNews.venue}</li>
                    <li>${weeklyNews.date}</li>
                </ul>
            </div>
        `;

        newsOutput.appendChild(newsCard);
    });
})

.catch(error => console.error("Error fetching data:", error))