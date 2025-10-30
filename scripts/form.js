// This file handles the registration form submission, the success popup,
// the download countdown, and the integration with Google Apps Script.

document.addEventListener('DOMContentLoaded', () => {
    // --- FORM AND POPUP ELEMENTS ---
    const form = document.getElementById('registration-form');
    const submitButton = document.getElementById('submit-button');
    const feedbackDiv = document.getElementById('form-feedback');
    
    const popupOverlay = document.getElementById('download-popup-overlay');
    const closePopupButton = document.getElementById('close-popup-button');
    const downloadButton = document.getElementById('download-button');
    const countdownTimerSpan = document.getElementById('countdown-timer');

    // --- GOOGLE APPS SCRIPT URL ---
    // !!! IMPORTANTE: Substitua esta URL pela URL do seu Web App do Google Apps Script !!!
  
    const googleScriptURL = "https://script.google.com/macros/s/AKfycbwzMNjL0dT_Ux-YCuRo4JiJGAD_6RcUSaKyL_u0Lk9yeQruPavc3MUsVPCYZx6iEIMw/exec";


    // --- EVENT LISTENERS ---
    if (form) {
        form.addEventListener('submit', handleFormSubmit);
    }

    if (closePopupButton) {
        closePopupButton.addEventListener('click', closePopup);
    }
    
    // --- FUNCTIONS ---

    /**
     * Handles the form submission process.
     * @param {Event} e The form submission event.
     */
    async function handleFormSubmit(e) {
        e.preventDefault();
        
        // Show loading state
        setLoading(true);
        
        const formData = new FormData(form);
        
        try {
            // Send data to Google Apps Script
            const response = await fetch(googleScriptURL, {
                method: 'POST',
                body: formData
            });
            const result = await response.json();

            if (result.result === "success") {
                // If data is sent successfully, show the download popup
                showPopup();
                startDownloadCountdown();
                form.reset();
            } else {
                // If there's an error from the script
                throw new Error(result.message || 'An unknown error occurred.');
            }

        } catch (error) {
            // Handle network errors or errors from the script
            console.error('Error submitting form:', error);
            feedbackDiv.innerHTML = `<p class="text-red-600 font-bold">Ocorreu um erro. Tente novamente.</p>`;
        } finally {
            // Reset loading state
            setLoading(false);
        }
    }

    /**
     * Displays the download popup.
     */
    function showPopup() {
        if (popupOverlay) {
            popupOverlay.classList.add('visible');
            // Re-initialize Feather icons for the icon inside the popup
            feather.replace();
        }
    }

    /**
     * Hides the download popup.
     */
    function closePopup() {
        if (popupOverlay) {
            popupOverlay.classList.remove('visible');
        }
    }

    /**
     * Starts the 10-second countdown for the download.
     */
    function startDownloadCountdown() {
        let seconds = 10;
        
        // --- !!! IMPORTANTE: Coloque aqui o link para o seu ficheiro .zip ou .exe !!! ---
        const downloadLink = 'https://github.com/multsoftlineLDA/saremedica/tree/main/assets/donwload/msline_saremedica.zip'; // Exemplo
        downloadButton.href = downloadLink;
        
        // Reset button state
        downloadButton.classList.add('bg-gray-300', 'cursor-not-allowed');
        downloadButton.classList.remove('bg-secondary', 'hover:bg-primary');
        downloadButton.innerHTML = `Aguarde... (<span id="countdown-timer">${seconds}</span>s)`;

        const interval = setInterval(() => {
            seconds--;
            if (countdownTimerSpan) {
                countdownTimerSpan.textContent = seconds;
            }

            if (seconds <= 0) {
                clearInterval(interval);
                // Enable the download button
                downloadButton.classList.remove('bg-gray-300', 'cursor-not-allowed');
                downloadButton.classList.add('bg-secondary', 'hover:bg-primary');
                downloadButton.textContent = 'Download Agora';
                // Optional: a\utomatically trigger the download
                // downloadButton.click(); 
            }
        }, 1000);
    }

    /**
     * Sets the loading state of the form button and feedback text.
     * @param {boolean} isLoading - Whether the form is in a loading state.
     */
    function setLoading(isLoading) {
        if (isLoading) {
            submitButton.disabled = true;
            submitButton.textContent = 'A Enviar...';
            feedbackDiv.innerHTML = '';
        } else {
            submitButton.disabled = false;
            submitButton.textContent = 'Submeter Pedido';
        }
    }
});
