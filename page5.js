// ---------------------------
// ELEMENTS
// ---------------------------
const reactionImg = document.querySelector(".reaction-img");
const napkinContent = document.querySelector(".napkin-content");

const line1 = document.getElementById("line1");
const line2 = document.getElementById("line2");
const line3 = document.getElementById("line3");

let firstTapDone = false;

// ---------------------------
// MAIN TAP LOGIC (NO HINTS)
// ---------------------------
document.body.addEventListener("click", () => {

    if (!firstTapDone) {
        firstTapDone = true;

        // Instantly hide image + content
        reactionImg.style.opacity = "0";
        napkinContent.style.opacity = "0";

        // Update content
        napkinContent.style.gap = "0";

        line1.textContent = "LOOK! THERE IS A";
        line2.textContent = "gift";
        line3.style.display = "block";

        line1.style.color = "#620029";
        line2.style.color = "#620029";
        line3.style.color = "#620029";

        // Instantly show updated content
        napkinContent.style.opacity = "1";

        return;
    }

    // SECOND TAP → redirect to page7
    window.location.href = "page7.html";
});
