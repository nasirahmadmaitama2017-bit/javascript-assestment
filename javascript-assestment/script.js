document.addEventListener("DOMContentLoaded", function() {

    const studentForm = document.getElementById("studentForm");

    studentForm.addEventListener("submit", function(event) {

        // Prevent page refresh
        event.preventDefault();

        // Get student details
        const name = document.getElementById("studentName").value.trim();
        const school = document.getElementById("schoolName").value.trim();
        const course = document.getElementById("course").value.trim();

        const message = document.getElementById("formMessage");
        const cardResult = document.getElementById("cardResult");

        // Check empty fields
        if (!name || !school || !course) {
            message.textContent = "Please fill in all the empty fields!";
            cardResult.hidden = true;
            return;
        }

        // Display student information
        document.getElementById("cardStudentName").textContent = name;
        document.getElementById("cardSchoolName").textContent = school;
        document.getElementById("cardCourse").textContent = course;

        document.getElementById("cardNumber").textContent = "Card No: SC-2026";

        // Clear error message
        message.textContent = "";

        // Show generated card
        cardResult.hidden = false;

        // Scroll to student card
        cardResult.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

    });

});