const containerEl = document.querySelector(".container");

const careers = ["YouTuber", "Web Developer", "Freelancer","Instructor"];

let careerIndex = 0;

let characterIndex = 0;


function updateCareer(){
    characterIndex++;
    containerEl.innerHTML = `
    <h1>I am ${careers[careerIndex].slice(0,1) === "I" ? "an" : "a"} <span> ${careers[careerIndex].slice(0,characterIndex)} </span></h1>
    `;

    if(characterIndex === careers[careerIndex].length){
        careerIndex++;
        characterIndex = 0;
    }

    if(careerIndex === careers.length){
        careerIndex = 0;
    }
    setTimeout(updateCareer, 300);
};
updateCareer();