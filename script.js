// ==========================================================================
// ELEGANT TYPEWRITER & DELETING ENGINE FOR TAB TITLE
// ==========================================================================
(function() {
    const phrases = [
        "OMAAN PORTFOLIO",
        "HIRE ME NOW 💼",
        "START A PROJECT ? 🚀",
        "FULL-STACK DEVELOPER ⚡"
    ];

    let phraseIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    // Speeds Configuration (In milliseconds)
    const TYPE_SPEED = 90;     // Type hone ki speed
    const DELETE_SPEED = 50;   // Delete hone ki speed
    const HOLD_DELAY = 1800;   // Pura word type hone ke baad rukunay ka time

    function typeWriter() {
        const currentPhrase = phrases[phraseIndex];
        
        if (isDeleting) {
            // Text delete ho raha hai
            charIndex--;
            document.title = "▶ " + currentPhrase.substring(0, charIndex);
        } else {
            // Text type ho raha hai
            charIndex++;
            document.title = "▶ " + currentPhrase.substring(0, charIndex) + "█";
        }

        let currentSpeed = isDeleting ? DELETE_SPEED : TYPE_SPEED;

        // Jab word pura type ho jaye
        if (!isDeleting && charIndex === currentPhrase.length) {
            currentSpeed = HOLD_DELAY; // Ruko yahan
            isDeleting = true;
            document.title = "▶ " + currentPhrase; // Cursor remove karke clean dikhao
        } 
        // Jab word pura delete ho jaye
        else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            phraseIndex = (phraseIndex + 1) % phrases.length; // Agla phrase lao
            currentSpeed = 300; // Thoda pause agle word se pehle
        }

        setTimeout(typeWriter, currentSpeed);
    }

    // Boot
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', typeWriter);
    } else {
        typeWriter();
    }
})();