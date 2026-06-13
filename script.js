document.addEventListener("DOMContentLoaded", function () {
    const video = document.createElement("video");
    const canvasElement = document.getElementById("canvas");
    const canvas = canvasElement.getContext("2d");
    const scanResult = document.getElementById("scan-result");
    const scanAgainBtn = document.getElementById("scan-again");
    let scanning = false;

    navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" } })
        .then(function (stream) {
            video.srcObject = stream;
            video.setAttribute("playsinline", true);
            video.play();
            scanning = true;
            requestAnimationFrame(tick);
        })
        .catch(function (err) {
            scanResult.textContent = "Camera access denied or unavailable.";
        });

    function tick() {
        if (scanning) {
            canvas.drawImage(video, 0, 0, canvasElement.width, canvasElement.height);
            let imageData = canvas.getImageData(0, 0, canvasElement.width, canvasElement.height);
            let code = jsQR(imageData.data, imageData.width, imageData.height, {
                inversionAttempts: "dontInvert",
            });

            if (code) {
                scanning = false;
                video.srcObject.getTracks().forEach(track => track.stop());

                fetchGuestDetails(code.data);
            } else {
                requestAnimationFrame(tick);
            }
        }
    }

    function isSafeUrl(url) {
        try {
            const parsed = new URL(url);
            return parsed.protocol === "https:" || parsed.protocol === "http:";
        } catch (e) {
            return false;
        }
    }

    function fetchGuestDetails(qrCode) {
        fetch("data/guests.json")
            .then(function (response) {
                if (!response.ok) {
                    throw new Error("Network response was not ok");
                }
                return response.json();
            })
            .then(function (data) {
                let guest = data.find(g => g.id === qrCode);
                if (guest) {
                    scanResult.textContent = "";

                    var heading = document.createElement("h3");
                    heading.textContent = "Guest Details:";
                    scanResult.appendChild(heading);

                    var namePara = document.createElement("p");
                    var nameLabel = document.createElement("strong");
                    nameLabel.textContent = "Name: ";
                    namePara.appendChild(nameLabel);
                    namePara.appendChild(document.createTextNode(guest.name));
                    scanResult.appendChild(namePara);

                    var telPara = document.createElement("p");
                    var telLabel = document.createElement("strong");
                    telLabel.textContent = "Phone: ";
                    telPara.appendChild(telLabel);
                    telPara.appendChild(document.createTextNode(guest.tel));
                    scanResult.appendChild(telPara);

                    if (isSafeUrl(guest.url)) {
                        var urlPara = document.createElement("p");
                        var urlLabel = document.createElement("strong");
                        urlLabel.textContent = "Website: ";
                        urlPara.appendChild(urlLabel);
                        var link = document.createElement("a");
                        link.href = guest.url;
                        link.target = "_blank";
                        link.rel = "noopener noreferrer";
                        link.textContent = guest.url;
                        urlPara.appendChild(link);
                        scanResult.appendChild(urlPara);
                    }

                    if (guest.logo && /^[a-zA-Z0-9._-]+$/.test(guest.logo)) {
                        var img = document.createElement("img");
                        img.src = "https://raw.githubusercontent.com/kalfking/qr-scanner-test/main/public/" + encodeURIComponent(guest.logo);
                        img.width = 100;
                        img.alt = guest.name + " logo";
                        scanResult.appendChild(img);
                    }
                } else {
                    scanResult.textContent = "Guest not found!";
                    scanResult.style.color = "red";
                }
                scanAgainBtn.style.display = "block";
            })
            .catch(function (error) {
                scanResult.textContent = "Error fetching guest details.";
                scanResult.style.color = "red";
            });
    }

    scanAgainBtn.addEventListener("click", function () {
        window.location.reload();
    });
});
