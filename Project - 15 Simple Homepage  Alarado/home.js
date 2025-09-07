function showSidebar(){
    const sidebar = document.querySelector('.sidebar');
    sidebar.style.display = 'flex'
}

function hideSidebar(){
    const sidebar = document.querySelector('.sidebar');
    sidebar.style.display = 'none'
}

// document.addEventListener('DOMContentLoaded', () => {
//     const toggleButtons = document.querySelectorAll('.toggle, .toggle-sidebar');

//     toggleButtons.forEach(button => {
//         button.addEventListener('click', () => {
//             document.body.classList.toggle('dark-mode');
//         });
//     });
// });

document.addEventListener('DOMContentLoaded', () => {
    const toggleButtons = document.querySelectorAll('.toggle, .toggle-sidebar');
    const logo = document.getElementById('logo');
    const lightLogo = 'path/to/light-logo.svg'; // Replace with the actual path to the light logo
    const darkLogo = 'path/to/dark-logo.svg';   // Replace with the actual path to the dark logo

    toggleButtons.forEach(button => {
        button.addEventListener('click', () => {
            document.body.classList.toggle('dark-mode');
            
            // Toggle the logo
            if (document.body.classList.contains('dark-mode')) {
                logo.src = darkLogo;
            } else {
                logo.src = lightLogo;
            }
        });
    });
});

