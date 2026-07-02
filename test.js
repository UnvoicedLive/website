document.addEventListener("DOMContentLoaded", function() {
    var audioToPlay = document.getElementById("audioFile");

    function playAudioOnFirstClick() {
        audioToPlay.play()
            .then(() => {
                console.log("Audio playing successfully.");
                // Remove listener so future clicks don't re-trigger this function
                document.removeEventListener("click", playAudioOnFirstClick);
            })
            .catch(error => {
                console.error("Playback blocked or failed:", error);
            });
    }

    // Listen for a click anywhere on the page
    document.addEventListener("click", playAudioOnFirstClick);
});
