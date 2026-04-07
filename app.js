function navigate(screen) {
    document.querySelectorAll(".screen").forEach(function(s) {
        s.classList.remove("active");
    });
    document.getElementById(screen).classList.add("active");
}

// EMOTIONS
var emotionsHtml = "";
emotionsHtml += "<div class=\"card\" style=\"animation: wiggle 1s infinite;\">😊 Happy</div>";
emotionsHtml += "<div class=\"card\">😢 Sad</div>";
emotionsHtml += "<div class=\"card\">😡 Angry</div>";
emotionsHtml += "<div class=\"card\">😨 Scared</div>";
document.getElementById("emotion-cards").innerHTML = emotionsHtml;

// HYGIENE
var hygieneHtml = "";
hygieneHtml += "<div class=\"card\">🪥 Brush Teeth</div>";
hygieneHtml += "<div class=\"card\">🧼 Wash Hands</div>";
hygieneHtml += "<div class=\"card\">🚿 Shower Time</div>";
document.getElementById("hygiene-list").innerHTML = hygieneHtml;

// ADVENTURES
var adventureHtml = "";
adventureHtml += "<div class=\"card\" style=\"animation: pulse 2s infinite;\">🌟 Start Adventure</div>";
document.getElementById("adventure-area").innerHTML = adventureHtml;

// CALM TOOLS
var calmHtml = "";
calmHtml += "<div class=\"breath-circle\"></div>";
calmHtml += "<div class=\"card\" style=\"animation: glow 2s infinite;\">🎵 Calm Sounds</div>";
document.getElementById("calm-tools").innerHTML = calmHtml;

// SOUND HOOKS
function playSound(name) {
    var audio = new Audio("assets/audio/" + name + ".wav");
    audio.play().catch(function(){});
}

document.addEventListener("click", function(e) {
    if (e.target.classList.contains("card")) {
        playSound("tap");
    }
});
