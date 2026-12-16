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

// Live Houston Weather
async function getWeather() {
    const status = document.getElementById("weather-status");

    try {
        const response = await fetch(
            "https://api.open-meteo.com/v1/forecast?latitude=29.7604&longitude=-95.3698&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m&temperature_unit=fahrenheit&wind_speed_unit=mph&timezone=America%2FChicago"
        );

        if (!response.ok) {
            throw new Error("Weather unavailable");
        }

        const data = await response.json();
        const current = data.current;

        const descriptions = {
            0: "Clear skies ☀️",
            1: "Mostly clear 🌤️",
            2: "Partly cloudy ⛅",
            3: "Cloudy ☁️",
            45: "Foggy 🌫️",
            48: "Foggy 🌫️",
            51: "Light drizzle 🌦️",
            61: "Rainy 🌧️",
            63: "Moderate rain 🌧️",
            65: "Heavy rain 🌧️",
            80: "Rain showers 🌦️",
            95: "Thunderstorms ⛈️"
        };

        document.getElementById("temperature").textContent =
            Math.round(current.temperature_2m) + "°F";

        document.getElementById("weather-description").textContent =
            descriptions[current.weather_code] || "Current conditions";

        document.getElementById("weather-details").textContent =
            "Feels like " + Math.round(current.apparent_temperature) +
            "°F | Humidity " + current.relative_humidity_2m +
            "% | Wind " + current.wind_speed_10m + " mph";

        status.textContent = "Current conditions in Houston, TX";

    } catch (error) {
        status.textContent = "Weather is currently unavailable.";
    }
}

getWeather();
