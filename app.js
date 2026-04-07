function navigate(screen) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    document.getElementById(screen).classList.add('active');
}

document.getElementById('emotion-cards').innerHTML = 
    <div class="card">😊 Happy</div>
    <div class="card">😢 Sad</div>
    <div class="card">😡 Angry</div>
    <div class="card">😨 Scared</div>
;

document.getElementById('hygiene-list').innerHTML = 
    <div class="card">🪥 Brush Teeth</div>
    <div class="card">🧼 Wash Hands</div>
    <div class="card">🚿 Shower Time</div>
;

document.getElementById('calm-tools').innerHTML = 
    <div class="card">🌬️ Breathing</div>
    <div class="card">🎵 Calm Sounds</div>
    <div class="card">🌈 Colour Flow</div>
;
