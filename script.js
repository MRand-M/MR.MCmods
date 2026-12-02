const acceptButton = document.getElementById("accept");
const terms = document.getElementById("terms");
const video = document.getElementById("myVideo");

acceptButton.addEventListener("click", () => {

    // Hide terms page
    terms.style.display = "none";

    // Show video
    video.style.display = "block";

    // Request fullscreen
    if (document.documentElement.requestFullscreen) {
        document.documentElement.requestFullscreen()
            .catch(error => {
                console.log("Fullscreen unavailable:", error);
            });
    }

    // Play video with sound
    video.play().catch(error => {
        console.log("Video playback failed:", error);
    });

});
