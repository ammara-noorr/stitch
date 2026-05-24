// Global State
let darkMode = false;

// Function Declaration
function showMessage() {
    alert("Welcome to StudyHub!");
}

// Arrow Function
const toggleTheme = () => {
    darkMode = !darkMode;
    document.body.classList.toggle("dark");
};

// Local State
function updateCounter() {
    let count = 1;
    console.log("Local count:", count);
}

// Function State
function visitorCounter() {
    if (!visitorCounter.count) {
        visitorCounter.count = 0;
    }
    visitorCounter.count++;
    document.getElementById("visits").innerText =
        "Visitors: " + visitorCounter.count;
}

visitorCounter();
updateCounter();