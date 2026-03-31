const form = document.querySelector("#form");
const list = document.querySelector("#list");
const pairs = document.querySelector("#pairs");

let players = [];

form.addEventListener("submit",(event)=>{
    event.preventDefault();

    const name = document.querySelector("#playerName").value;

    const player = {
        name: name
    };

    players.push(player);

    displayPlayers();
    displayPair();

    form.reset();
});

function displayPlayers(){
    list.innerHTML="";

    for(let i=0;i<players.length;i++){
        const li = document.createElement("li");
        li.textContent = players[i].name;
        list.appendChild(li);
    }
}

function displayPair(){
    pairs.innerHTML="";

    for(let i=0;i<players.length;i+=2){

        if(players[i+1]){

            const li = document.createElement("li");
            li.textContent = players[i].name + " vs " + players[i+1].name;

            pairs.appendChild(li);
        }

    }
}