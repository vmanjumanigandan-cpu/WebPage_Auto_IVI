
// Select application content area

const appContent = document.getElementById('app-content');


// Select all application buttons

const appButtons = document.querySelectorAll('.app-card');


// Function to open application

function openApplication(pageName) {

    switch (pageName) {

        case 'audio':

            appContent.innerHTML = `
                <h2>Audio and Media</h2>
                <p>Audio module will be implemented in Phase 3.</p>
            `;

            break;


        case 'bluetooth':

            appContent.innerHTML = `
                <h2>Bluetooth Settings</h2>
                <p>Bluetooth module will be implemented soon.</p>
            `;

            break;


        case 'phone':

            appContent.innerHTML = `
                <h2>Phone Connectivity</h2>
                <p>Phone module will be implemented soon.</p>
            `;

            break;


        case 'navigation':

            appContent.innerHTML = `
                <h2>Navigation</h2>
                <p>Navigation module will be implemented soon.</p>
            `;

            break;


        case 'settings':

            appContent.innerHTML = `
                <h2>Vehicle Settings</h2>
                <p>Settings module will be implemented soon.</p>
            `;

            break;


        case 'voice':

            appContent.innerHTML = `
                <h2>Voice Assistant</h2>
                <p>Voice assistant module will be implemented soon.</p>
            `;

            break;


        case 'system':

            appContent.innerHTML = `
                <h2>System Management</h2>
                <p>System management module will be implemented soon.</p>
            `;

            break;


        default:

            appContent.innerHTML = `
                <h2>Application Not Found</h2>
            `;
    }

}


// Add click event to every application button

appButtons.forEach(function(button) {

    button.addEventListener('click', function() {

        const selectedPage = button.dataset.page;

        openApplication(selectedPage);

    });

});


// Home button functionality

document.getElementById('home-button')
    .addEventListener('click', function() {

        appContent.innerHTML = `
            <h2>Infotainment Home</h2>
            <p>Your automotive infotainment system is ready.</p>
        `;

    });


// Power button functionality

document.getElementById('power-button')
    .addEventListener('click', function() {

        document.getElementById('system-status').textContent =
            'POWER OFF';

        appContent.innerHTML = `
            <h2>System Powered Off</h2>
            <p>Infotainment is currently switched off.</p>
        `;

    });


console.log('AutoIVI application loaded successfully');
