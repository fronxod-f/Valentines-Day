const svg = document.getElementById("swapSvg");
let tapCount = 0;

// ---------------------------
// TAP LOGIC (NO HINTS)
// ---------------------------
function handleTap() {

    svg.classList.add("animate-out");

    setTimeout(() => {
        tapCount++;

        if (tapCount === 1) {
            // Show 2.svg
            svg.src = "Images/2.svg";
            svg.style.width = "";

        } else if (tapCount === 2) {
            // Show 3.svg
            svg.src = "Images/3.svg";
            svg.style.width = "400px";

            // Disable further taps
            document.body.removeEventListener("click", handleTap);
        }

        svg.classList.remove("animate-out");
        svg.classList.add("animate-in");

        setTimeout(() => {
            svg.classList.remove("animate-in");
        }, 400);

    }, 400);
}

// ---------------------------
// INITIALIZE
// ---------------------------
document.body.addEventListener("click", handleTap);
