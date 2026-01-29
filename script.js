console.log("System Gemini Lab: Gotowy.");

function toggleSecret() {
    // Pobieramy panel
    const panel = document.getElementById('secret-panel');
    
    // Przełączamy klasę 'active' (jak włącznik światła)
    panel.classList.toggle('active');
    
    // Log dla pewności
    if (panel.classList.contains('active')) {
        console.log("ALERT: Otwarto sekcję tajną.");
    } else {
        console.log("System: Zamknięto sekcję tajną.");
    }
}
