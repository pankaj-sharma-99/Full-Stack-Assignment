
async function getJoke() {

    // Select HTML elements
    let setup = document.getElementById("setup");
    let punchline = document.getElementById("punchline");

    try {

        setup.textContent = "Loading joke...";
        punchline.textContent = "";

        // Fetch data from API
        let response = await fetch(
            "https://official-joke-api.appspot.com/random_joke"
        );

        // Convert response into JSON
        let data = await response.json();

        // Display joke
        setup.textContent = data.setup;
        punchline.textContent = data.punchline;

    }
    catch (error) {

        setup.textContent = "Oops! Something went wrong.";
        punchline.textContent = "Please try again.";

        console.log(error);
    }
}
