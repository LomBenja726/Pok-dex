const listContainer = document.getElementById('pokedex-list');
const detailsContainer = document.getElementById('pokemon-details');
const searchBtn = document.getElementById('search-btn');
const input = document.getElementById('pokemon-input');


// Cargar la lista de 151 Pokémon
async function getList() 
{
    const res = await fetch('https://pokeapi.co/api/v2/pokemon?limit=151');
    const data = await res.json();
    
    data.results.forEach(pokemon => {
        const div = document.createElement('div');
        div.classList.add('pokemon-item');
        div.textContent = pokemon.name;
        div.onclick = () => getDetails(pokemon.name);
        listContainer.appendChild(div);
    });
}



// Cargar fotos y stats
async function getDetails(name) 
{
    const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${name}`);
    const data = await res.json();

    detailsContainer.innerHTML = `
        <div class="card-data">
            <h3>#${data.id} - ${data.name.toUpperCase()}</h3>
            <div class="img-container">
                <img src="${data.sprites.other['official-artwork'].front_default}">
            </div>
            <div class="stats">
                <p>STATS</p>
                ${data.stats.map(s => `
                    <div class="stat-bar">
                        <span>${s.stat.name}</span>
                        <span>${s.base_stat}</span>
                    </div>
                `).join('')}
            </div>
        </div>
    `;
}


searchBtn.onclick = () => getDetails(input.value.toLowerCase());
getList();