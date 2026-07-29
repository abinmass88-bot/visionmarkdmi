const QRCode = require("qrcode");

const generateQRCodeDataURL = async (dataPayload) => {
  try {
    const payloadString = typeof dataPayload === "object" ? JSON.stringify(dataPayload) : String(dataPayload);
    const qrDataURL = await QRCode.toDataURL(payloadString, {
      errorCorrectionLevel: "H",
      type: "image/png",
      margin: 2,
      color: {
        dark: "#1E1B4B",
        light: "#FFFFFF"
      }
    });
    return qrDataURL;
  } catch (error) {
    throw new Error(`QR Code generation failed: ${error.message}`);
  }
};

module.exports = {
  generateQRCodeDataURL
};
