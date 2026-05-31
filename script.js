
// Wait until the website is fully loaded in the browser
document.addEventListener("DOMContentLoaded", function() {
    
    
    var cards = document.querySelectorAll(".profile-card");

    // Loop through each profile card using a simple loop
    for (var i = 0; i < cards.length; i++) {
        var card = cards[i];

        // 1. When the mouse moves inside the card
        card.addEventListener("mousemove", function(event) {
            // Get the current card being hovered over
            var currentCard = event.currentTarget;
            
            // Get the card's width, height, and screen position
            var rect = currentCard.getBoundingClientRect();
            
            // Calculate where the mouse is inside the card (X and Y coordinates)
            var mouseX = event.clientX - rect.left;
            var mouseY = event.clientY - rect.top;

            // Simple Tilt Math:
            // 1. Calculate ratio (mouseX divided by card width) to get a value from 0 to 1.
            // 2. Multiply by 20 to scale it from 0 to 20.
            // 3. Subtract 10 to shift the range from -10 to +10 degrees.
            var rotateY = ((mouseX / rect.width) * 20) - 10;
            var rotateX = 10 - ((mouseY / rect.height) * 20);

            // Temporarily make transition fast so card moves instantly with mouse
            currentCard.style.transition = "transform 0.1s ease";

            // Apply the 3D rotation and zoom using simple string concatenation
            currentCard.style.transform = "perspective(1000px) rotateX(" + rotateX + "deg) rotateY(" + rotateY + "deg) scale(1.05) translateY(-5px)";
        });

        // 2. When the mouse leaves the card (Reset position)
        card.addEventListener("mouseleave", function(event) {
            var currentCard = event.currentTarget;
            
            // Make transition slower so it slides back smoothly to resting position
            currentCard.style.transition = "transform 0.5s ease, box-shadow 0.5s ease, border-color 0.5s ease";
            
            // Reset rotations and scale back to normal
            currentCard.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1) translateY(0px)";
        });
    }
});

/**
 * Triggered when a user clicks the "Contact Me" button on any student card.
 * Shows a pop-up alert (toast) notification on screen.
 * 
 * @param studentName The name of the selected student
 */
function connectStudent(studentName) {
    // Find the toast popup element in the HTML
    var toast = document.getElementById("toast");
    
    // Set the pop-up text using simple string concatenation
    toast.innerHTML = "Inquiry sent to <strong>" + studentName + "</strong>! Check your email soon.";
    
    // Add the "show" class to slide it up onto screen
    toast.classList.add("show");
    
    // Hide the popup automatically after 3 seconds (3000 milliseconds)
    setTimeout(function() {
        toast.classList.remove("show");
    }, 3000);
}
