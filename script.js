document.addEventListener("DOMContentLoaded", function(){
    // Getting all elements
    const result = document.getElementById("result");
    const incrementBtn = document.getElementById("increment");
    const decrementBtn = document.getElementById("decrement");
    const resetBtn = document.getElementById("reset");

    // Initial counter value
    let counter = 0;

    // Function to update the displayed counter value
    function updateResult () {
        result.textContent = counter;
        result.style.color = counter > 0 ? "#67e26b" : counter < 0 ? "#ff7c7c" : "#222";
    }

    // Button Functionality for Increment
    incrementBtn.addEventListener("click", function() {
        counter++;
        updateResult();
    })

    // Button Functionality for Decrement
    decrementBtn.addEventListener("click", function() {
        counter--;
        updateResult();
    })

    // Button Functionality for Reset
    resetBtn.addEventListener("click", function() {
        counter = 0;
        updateResult();
    })
})