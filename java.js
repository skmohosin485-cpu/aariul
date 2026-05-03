function openVideo() {
    document.getElementById("socialModal").style.display = "flex";
}

function closeSocial() {
    document.getElementById("socialModal").style.display = "none";
}

// Window click korle jate bondho hoy
window.onclick = function(event) {
    let modal = document.getElementById("socialModal");
    if (event.target == modal) {
        modal.style.display = "none";
    }
}
