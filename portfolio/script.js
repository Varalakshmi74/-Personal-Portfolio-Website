// Project button

function showProject(projectName) {

    alert(
        projectName +
        " selected!\n\nProject details can be added here."
    );

}


// Contact Form

document
    .getElementById("contactForm")
    .addEventListener("submit", function(event) {

        event.preventDefault();

        const name =
            document.getElementById("name").value;

        const message =
            document.getElementById("formMessage");

        message.textContent =
            "Thank you, " + name +
            "! Your message has been received.";

        message.style.color = "green";

        document
            .getElementById("contactForm")
            .reset();

    });