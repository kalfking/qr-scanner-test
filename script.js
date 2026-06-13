document.addEventListener("DOMContentLoaded", function () {
    const video = document.createElement("video");
    const canvasElement = document.getElementById("canvas");
    const canvas = canvasElement.getContext("2d");
    const scanResult = document.getElementById("scan-result");
    const scanAgainBtn = document.getElementById("scan-again");
    let scanning = false;

    if (!canvas) {
        scanResult.innerHTML = `<p style="color: red;">Error: Unable to initialize canvas rendering context.</p>`;
        return;
    }

    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        scanResult.innerHTML = `<p style="color: red;">Error: Camera access is not supported in this browser.</p>`;
        return;
    }

    navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" } })
        .then(function (stream) {
            video.srcObject = stream;
            video.setAttribute("playsinline", true);
            return video.play();
        })
        .then(function () {
            scanning = true;
            requestAnimationFrame(tick);
        })
        .catch(function (error) {
            console.error("Camera initialization failed:", error);
            scanResult.innerHTML = `<p style="color: red;">Error: Could not access camera. ${error.message || "Please check permissions."}</p>`;
            scanAgainBtn.style.display = "block";
        });

    function tick() {
        if (!scanning) {
            return;
        }

        try {
            if (video.readyState < video.HAVE_CURRENT_DATA) {
                requestAnimationFrame(tick);
                return;
            }

            canvas.drawImage(video, 0, 0, canvasElement.width, canvasElement.height);
            let imageData = canvas.getImageData(0, 0, canvasElement.width, canvasElement.height);
            let code = jsQR(imageData.data, imageData.width, imageData.height, {
                inversionAttempts: "dontInvert",
            });

            if (code) {
                scanning = false;
                stopVideoStream();
                fetchGuestDetails(code.data);
            } else {
                requestAnimationFrame(tick);
            }
        } catch (error) {
            console.error("Error during QR scanning:", error);
            scanning = false;
            stopVideoStream();
            scanResult.innerHTML = `<p style="color: red;">Error during scanning: ${error.message}</p>`;
            scanAgainBtn.style.display = "block";
        }
    }

    function stopVideoStream() {
        if (video.srcObject) {
            video.srcObject.getTracks().forEach(track => track.stop());
        }
    }

    function fetchGuestDetails(qrCode) {
        fetch("https://raw.githubusercontent.com/kalfking-qr-scanner/main/guests.json")
            .then(function (response) {
                if (!response.ok) {
                    throw new Error(`Server responded with status ${response.status}`);
                }
                return response.json();
            })
            .then(function (data) {
                let guest = data.find(g => g.id === qrCode);
                if (guest) {
                    scanResult.innerHTML = `
                        <h3>Guest Details:</h3>
                        <p><strong>Name:</strong> ${guest.name}</p>
                        <p><strong>Phone:</strong> ${guest.tel}</p>
                        <p><strong>Website:</strong> <a href="${guest.url}" target="_blank">${guest.url}</a></p>
                        <img src="https://raw.githubusercontent.com/kalfking-qr-scanner/main/public/${guest.logo}" width="100">
                    `;
                } else {
                    scanResult.innerHTML = `<p style="color: red;">Guest not found!</p>`;
                }
                scanAgainBtn.style.display = "block";
            })
            .catch(function (error) {
                console.error("Failed to fetch guest details:", error);
                scanResult.innerHTML = `<p style="color: red;">Error fetching guest details: ${error.message}</p>`;
                scanAgainBtn.style.display = "block";
            });
    }

    scanAgainBtn.addEventListener("click", function () {
        window.location.reload();
    });
});
