let digits = [0, 0, 0, 0];
let unlocked = false;

function updateDisplay() {
    for (let i = 0; i < 4; i++) {
        document.getElementById("d" + i).textContent = digits[i];
    }

    const code = digits.join("");

    if (code === "1402" && !unlocked) {
        unlocked = true;

        // Step 1 — fade out current screen
        document.body.classList.add("fade-out");

        // Step 2 — after delay, replace content
        setTimeout(() => {
            document.body.innerHTML = `
                <div id="valentineText" style="
                    font-family: 'Inria Serif', serif;
                    color: #620029;
                    font-size: 32px;
                    text-align: center;">
                    TODAY IS <br>
                    VALENTINE'S DAY <br><br>
                    <span id="meansText" style="opacity: 0;">THIS MEANS...</span>
                </div>
            `;

            document.body.classList.remove("fade-out");
            document.body.classList.add("fade-in");

            requestAnimationFrame(() => {
                document.body.addEventListener("click", handleTap);
            });

        }, 800);
    }
}

function goToPage3() {
    window.location.href = "page3.html";
}

document.querySelectorAll(".arrow").forEach(btn => {
    btn.addEventListener("click", () => {
        const index = parseInt(btn.dataset.index);

        if (btn.classList.contains("up")) {
            digits[index] = (digits[index] + 1) % 10;
        } else {
            digits[index] = (digits[index] - 1 + 10) % 10;
        }

        updateDisplay();
    });
});

updateDisplay();

let meansRevealed = false;

function handleTap() {
    if (!meansRevealed) {
        const means = document.getElementById("meansText");
        means.style.transition = "opacity 1.2s ease-in";
        means.style.opacity = "1";

        meansRevealed = true;

    } else {
        goToPage3();
    }
}
