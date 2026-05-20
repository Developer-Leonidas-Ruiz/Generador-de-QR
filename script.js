// script.js

function generateQR(){

    const qrContainer = document.getElementById("qrcode");

    const qrText = document.getElementById("qrText").value;

    qrContainer.innerHTML = "";

    if(qrText.trim() === ""){
        alert("Escribe un texto o enlace");
        return;
    }

    new QRCode(qrContainer, {
        text: qrText,
        width: 250,
        height: 250,
        colorDark: "#000000",
        colorLight: "#ffffff",
        correctLevel: QRCode.CorrectLevel.H
    });

}