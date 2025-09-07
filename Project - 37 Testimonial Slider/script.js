const testimonials = [
    {
        name: "-Asif Shahriar",
        photoUrl: "https://images.unsplash.com/photo-1633332755192-727a05c4013d?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NDh8fHVzZXJ8ZW58MHx8MHx8fDA%3D",
        text: "google makes me more productive and gets the job done in a fraction of the time. I'm glad I found google.",
    },
    {
        name: "-Cindrella",
        photoUrl: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        text: "apple is a game-changer. Instead of drowning in an endless chain of emails, there is clear and easy accountability meaning tasks actually get done!",
    },
    {
        name: "-Dead Pool",
        photoUrl: "https://images.unsplash.com/photo-1501432377862-3d0432b87a14?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwcm9maWxlLXBhZ2V8MTE0fHx8ZW58MHx8fHx8",
        text: "Would definitely recommend amazon and will definitely be ordering again.",
    }
];

const igmEl = document.querySelector("img");
const textEl = document.querySelector(".text");
const unserName = document.querySelector(".username");

let idx = 0;

updateTestimonial();

function updateTestimonial() {
    const {name, photoUrl, text} = testimonials[idx];
    igmEl.src = photoUrl;
    textEl.innerHTML = text;
    unserName.innerHTML = name;
    idx++;
    if(idx === testimonials.length){
        idx = 0;
    }

    setTimeout(() => {
        updateTestimonial();
    }, 5000);
}