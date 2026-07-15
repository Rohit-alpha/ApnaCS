console.log("Welcome to LearnHub!");
function openPage(page) {
    window.location.href = page;
}

function toggleCourse(id){

    const course = document.getElementById(id);

    if(course.style.display === "block"){
        course.style.display = "none";
    }
    else{
        course.style.display = "block";
    }

}

const searchInput = document.getElementById("searchInput");

if (searchInput) {

    searchInput.addEventListener("input", () => {

        let value = searchInput.value.toLowerCase();

        let courses = document.querySelectorAll(".course-card");

        courses.forEach(course => {

            let text = course.innerText.toLowerCase();

            if (text.includes(value)) {
                course.style.display = "block";
            } 
            else {
                course.style.display = "none";
            }

        });

    });

}