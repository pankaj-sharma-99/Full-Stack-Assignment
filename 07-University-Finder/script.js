
async function searchUniversities() {

    // Get country name
    let country = document.getElementById("countryInput").value.trim();

    let universityList = document.getElementById("universityList");
    let message = document.getElementById("message");

    // Validate input
    if (country === "") {
        message.textContent = "Please enter a country name!";
        universityList.innerHTML = "";
        return;
    }

    try {

        message.textContent = "Loading universities...";
        universityList.innerHTML = "";

        // API URL
        let url = "https://universities.hipolabs.com/search?country="
                  + encodeURIComponent(country);

        // Fetch API data
        let response = await fetch(url);

        if (!response.ok) {
            throw new Error("Failed to fetch university data");
        }

        // Convert response to JSON
        let universities = await response.json();

        // Check results
        if (universities.length === 0) {
            message.textContent = "No universities found!";
            return;
        }

        message.textContent =
            universities.length + " universities found!";

        // Display universities
        universities.forEach(function(university) {

            let card = document.createElement("div");
            card.className = "card";

            let name = document.createElement("h3");
            name.textContent = university.name;

            let state = document.createElement("p");
            state.textContent =
                "State: " +
                (university["state-province"] || "Not available");

            let website = document.createElement("p");
            website.textContent = "Website: ";

            let link = document.createElement("a");

            let websiteURL = university.web_pages?.[0];

            if (websiteURL) {
                link.href = websiteURL;
                link.textContent = websiteURL;
                link.target = "_blank";
                link.rel = "noopener noreferrer";
            } else {
                link.textContent = "Not available";
            }

            website.appendChild(link);

            card.appendChild(name);
            card.appendChild(state);
            card.appendChild(website);

            universityList.appendChild(card);

        });

    }
    catch (error) {

        message.textContent =
            "Something went wrong. Please try again.";

        console.log(error);

    }
}
