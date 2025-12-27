let homeScore = document.getElementById("home-score")
let guestScore = document.getElementById("guest-score")
let count = 0
let count1 = 0

function onePoint(){
    count += 1
    homeScore.textContent = count     
}
function twoPoint(){
    count += 2
    homeScore.textContent = count     
}
function threePoint(){
    count += 3
    homeScore.textContent = count     
}
function onePointG(){
    count1 += 1
    guestScore.textContent = count1     
}
function twoPointG(){
    count1 += 2
    guestScore.textContent = count1     
}
function threePointG(){
    count1 += 3
    guestScore.textContent = count1     
}