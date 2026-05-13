{
    // Detect if the user is on any version of IE and display the outdated browser warning
    const userAgentString = navigator?.userAgent;

    if (userAgentString) {
        const agent =
            userAgentString.indexOf("MSIE") > -1 ||
            userAgentString.indexOf("Trident/7.0") > -1;

        if (agent) {
            const message = document.getElementById("browser");
            const htmlContent =
                '<div class="browser-fallback__overlay"></div><div class="browser-fallback" role="dialog" aria-modal="true"><div class="browser-fallback__icon"><span class="browser-fallback__body"><span class="browser-fallback__dot"></span></span></div><h5 class="browser-fallback__heading">Your web browser is out of date.</h5><p class="content browser-fallback__content">Please use a different browser for more security, speed and the best experience on this site.</p><a href="https://browser-update.org/update.html?force_outdated=true" class="btn browser-fallback__button">Update Browser</a></div>';

            if (message) {
                message.innerHTML = htmlContent;
                message.style.display = "block";
            }
        }
    }
}
