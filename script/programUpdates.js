fetch('database/data.json')
.then(response => response.json())
.then(data => {
    //Use data from news and events
    const programUpdates = data.programUpdates || [];
    const programOutput = document.querySelector('.main-news');

    programUpdates.forEach(programUpdates => {
        const programCard = document.createElement('div');
        programCard.className = "program-card";
        programCard.innerHTML = `
            <div class="left-element">
                <img src = "${programUpdates.poster}" class="main-poster" />
            </div>
            <div class="right-element">
                <h3>${programUpdates.title}</h3>
                <p>${programUpdates.description}</p>
                <ul>
                    <li class="shadow">${programUpdates.venue}</li>
                    <li class="shadow">${programUpdates.date}</li>
                </ul>
            </div>
        `;
        programOutput.appendChild(programCard);
    });
})
.catch(error => console.error('Error fetching data:', error));