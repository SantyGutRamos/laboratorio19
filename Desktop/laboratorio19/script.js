// Ejercicio 3
function ejercicio3(id) {
    fetch(`https://pokeapi.co/api/v2/pokemon/${id}`)
    .then(r=>r.json())
    .then(d=>console.log(d.name));
}

// Ejercicio 4
function ejercicio4(){
    fetch("https://pokeapi.co/api/v2/pokemon/pikachu")
    .then(r=>r.json())
    .then(d=>console.log(d.height, d.weight));
}

// Ejercicio 5
async function ejercicio5(){
    const r = await fetch("https://pokeapi.co/api/v2/pokemon/pikachu");
    const d = await r.json();
    console.log(d.height, d.weight);
}

// Ejercicio 6
function ejercicio6(){
    fetch("https://pokeapi.co/api/v2/pokemon/charizard")
    .then(r=>r.json())
    .then(d=>console.log(d.sprites.front_default));
}

// Ejercicio 7
function ejercicio7(){
    fetch("https://pokeapi.co/api/v2/pokemon?limit=20")
    .then(r=>r.json())
    .then(d=>console.log(d.results));
}

// Ejercicio 8
function ejercicio8(){
    const n = Math.floor(Math.random()*898)+1;
    fetch(`https://pokeapi.co/api/v2/pokemon/${n}`)
    .then(r=>r.json())
    .then(d=>console.log(d.name));
}

// Ejercicio 9 
async function ejercicio9(id){
    const r = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
    const d = await r.json();
    const h = d.abilities.map(a=>a.ability.name).join(", ");
    document.getElementById("result9").innerHTML =
    `<img src="${d.sprites.front_default}">
     <h2>${d.name}</h2>
     <p>ID: ${d.id}</p>
     <p>Peso: ${d.weight}</p>
     <p>Altura: ${d.height}</p>
     <p>Habilidades: ${h}</p>`;
}

// Ejercicio 10 
async function ejercicio10(){
    let html = "";
    for(let i=1;i<=10;i++){
        const r = await fetch(`https://pokeapi.co/api/v2/pokemon/${i}`);
        const d = await r.json();
        html += 
        `<div>
            <img src="${d.sprites.front_default}">
            <h3>${d.name}</h3>
            <p>ID: ${d.id}</p>
        </div>`;
    }
    document.getElementById("result10").innerHTML = html;
}
