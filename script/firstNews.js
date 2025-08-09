fetch('../asset/database/data.json')
.then(response => response.json())
.then(data => {
    const firstNews = data.firstNews || [];
    const firstNewsOutput = document.querySelector('.firstNews');
        const firstNewsCard = document.createElement('div');
        firstNewsCard.className = 'first-news-card';
        firstNewsCard.innerHTML = `
        <div class="image-section">

        </div>
        <div>
            <h3></h3>
            <p></p>
            <ul>
                <li></li>
                <li></li>
            </ul>
        </div>
        `;
    })