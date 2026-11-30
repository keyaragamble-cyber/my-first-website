const welcomeButton = document.querySelector("#welcomeButton");
const welcomeMessage = document.querySelector("#welcomeMessage");
if (welcomeButton && welcomeMessage) {
    welcomeButton.addEventListener("click", function () {
        const isHidden = welcomeMessage.hidden;
        welcomeMessage.hidden = !isHidden;
        welcomeButton.setAttribute("aria-expanded", isHidden);
        welcomeButton.textContent = isHidden
            ? "Hide Welcome Message"
            : "Read My Welcome Message";
    });
}

const contactForm = document.querySelector("#contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const name = document.querySelector("#name");
        const email = document.querySelector("#email");
        const message = document.querySelector("#message");

        let isValid = true;

        document.querySelectorAll(".error-message").forEach(error => {
            error.style.display = "none";
        });

        if (name.value.trim() === "") {
            document.querySelector("#name-error").style.display = "block";
            isValid = false;
        }

        if (!email.validity.valid || email.value.trim() === "") {
            document.querySelector("#email-error").style.display = "block";
            isValid = false;
        }

        if (message.value.trim() === "") {
            document.querySelector("#message-error").style.display = "block";
            isValid = false;
        }

        if (isValid) {
            alert("Thank you! Your form passed validation.");
            contactForm.reset();
        }
    });
}

const factButton = document.querySelector("#factButton");
const factDisplay = document.querySelector("#factDisplay");

if (factButton && factDisplay) {
    factButton.addEventListener("click", async function () {
        factDisplay.textContent = "Loading a fun fact...";

        try {
            const response = await fetch("https://catfact.ninja/fact");

            if (!response.ok) {
                throw new Error("Could not load a fact.");
            }

            const data = await response.json();

            factDisplay.textContent = data.fact;

        } catch (error) {
            factDisplay.textContent =
                "Sorry, we couldn't load a fun fact. Please try again.";
        }
    });
}
