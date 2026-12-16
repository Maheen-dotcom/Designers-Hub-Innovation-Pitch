history.scrollRestoration = "manual";

window.addEventListener("load", function() {
    window.scrollTo(0, 0);
});
const tabButtons = document.querySelectorAll(".tab-button");
const innovationContent = document.getElementById("innovation-content");


const innovationData = {
    incremental: {
        title: "Incremental Innovation",
        description: "Designers Hub improves the traditional fashion shopping experience by introducing online designer profiles, easier product discovery, and customization options. Although it includes these small improvements, its overall concept goes beyond improving an existing service because it brings designers, customers, and manufacturers together in one integrated marketplace."
    },

    radical: {
        title: "Radical Innovation",
        description: "Designers Hub introduces a new digital approach that brings designers, customers, and manufacturers together through one connected fashion marketplace. However, it does not introduce fundamentally new technology or a completely new business model that transforms the fashion industry, which is why radical innovation is not its strongest fit."
    },

    disruptive: {
        title: "Disruptive Innovation",
        description: "Designers Hub aims to make fashion more accessible by helping independent designers reach customers without depending entirely on traditional fashion stores. Although it offers an alternative way to connect fashion participants, its main focus is not targeting overlooked or low-end customers to gradually challenge established businesses."
    },

    architectural: {
        title: "Architectural Innovation",
        description: "Designers Hub represents architectural innovation because it brings together existing components of the fashion industry, including designer showcases, online shopping, customization, and clothing manufacturing, within one integrated marketplace. It reorganizes these existing components to create a connected experience for designers, customers, and manufacturers."
    }
};


tabButtons.forEach(button => {
    button.addEventListener("click", () => {
        const selectedTab = button.dataset.tab;
        const selectedInnovation = innovationData[selectedTab];

        if (selectedInnovation) {
            innovationContent.innerHTML = `
    ${selectedTab === "architectural" ? '<span class="selected-label">OUR SELECTED INNOVATION</span>' : ''}
    <h3>${selectedInnovation.title}</h3>
    <p>${selectedInnovation.description}</p>
`;

            tabButtons.forEach(tab => tab.classList.remove("active"));
            button.classList.add("active");
        }
    });
});

const waitlistForm = document.getElementById("waitlist-form");

waitlistForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("fullName").value.trim();
    const email = document.getElementById("email").value.trim();
    const userType = document.getElementById("userType").value;

    const nameError = document.getElementById("name-error");
    const emailError = document.getElementById("email-error");
    const typeError = document.getElementById("type-error");
    const formMessage = document.getElementById("form-message");

    nameError.textContent = "";
    emailError.textContent = "";
    typeError.textContent = "";
    formMessage.textContent = "";

    let isValid = true;

    if (name.length < 3) {
        nameError.textContent = "Please enter a name with at least 3 characters.";
        isValid = false;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
        emailError.textContent = "Please enter a valid email address.";
        isValid = false;
    }

    if (userType === "") {
        typeError.textContent = "Please select your user type.";
        isValid = false;
    }

    if (isValid) {
        formMessage.textContent = "Thank you! You have successfully joined the Designers Hub waitlist.";
        waitlistForm.reset();
    }
});
