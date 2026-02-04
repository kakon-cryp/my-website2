document.addEventListener("DOMContentLoaded", function() {
    
    // Configuration for the intersection observer
    const observerOptions = {
        root: null, // Use the viewport
        rootMargin: '0px',
        threshold: 0.15 // Trigger when 15% of the element is visible
    };

    // Callback function to execute when elements cross threshold
    const observerCallback = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Add the class that triggers CSS transition
                entry.target.classList.add('visible');
                
                // Optional: Stop observing once animated (for performance)
                observer.unobserve(entry.target);
            }
        });
    };

    // Create the observer
    const observer = new IntersectionObserver(observerCallback, observerOptions);

    // Select all elements with the 'fade-in' class
    const animatedElements = document.querySelectorAll('.fade-in');
    
    // Tell the observer to watch these elements
    animatedElements.forEach(el => observer.observe(el));

});