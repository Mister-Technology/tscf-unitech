fetch('/database/programs.json')
.then(response => response.json())
.then(data => {
    const weeklyNews = data.featuredPrograms;
    const newsOutput = document.querySelector('.featured-programs');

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
                <p><a href="${weeklyNews.programPaper}" class="btn">Download Program Here</a></p>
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