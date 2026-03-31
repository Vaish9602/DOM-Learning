const form = document.querySelector("#form")
const list = document.querySelector("#list")
const winner = document.querySelector("#winner")

let players = []

form.addEventListener("submit",(event)=>{

event.preventDefault()

const name = document.querySelector("#playerName").value
const score = Number(document.querySelector("#playerScore").value)

const player = {
name: name,
score: score
}

players.push(player)

displayPlayerName()
displayWinner()

form.reset()

})

function displayPlayerName(){

list.innerHTML=""

for(let i=0;i<players.length;i++){

let li = document.createElement("li")

li.textContent = players[i].name + " - " + players[i].score

list.appendChild(li)

}

}

function displayWinner(){

if(players.length === 0) return

let max = players[0]

for(let i=1;i<players.length;i++){

if(players[i].score > max.score){

max = players[i]

}

}

winner.textContent = "Winner : " + max.name + " (" + max.score + ")"

}