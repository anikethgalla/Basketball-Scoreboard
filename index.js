let homeEl=document.getElementById("score-home")
let guestEl=document.getElementById("score-guest")


function addHome(points){
    homeEl.textContent = Number(homeEl.textContent) + points
}
function addGuest(points){
    guestEl.textContent = Number(guestEl.textContent) + points
}