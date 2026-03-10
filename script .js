let animeList = []

fetch("anime.json")
.then(res => res.json())
.then(data => {
animeList = data
showAnime(data)
})

function showAnime(data){

const container = document.getElementById("animeContainer")
container.innerHTML = ""

data.forEach(anime => {

container.innerHTML += `

<div class="card">
<img src="${anime.image}">
<h3>${anime.title}</h3>
<p>${anime.description}</p>
</div>
`})

}

document.getElementById("search").addEventListener("input", e => {

const value = e.target.value.toLowerCase()

const filtered = animeList.filter(anime =>
anime.title.toLowerCase().includes(value)
)

showAnime(filtered)

})