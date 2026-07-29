const PDFDocument = require("pdfkit");

const generateCertificateBuffer = async ({ userName, eventTitle, hoursAwarded, issueDate, certificateNumber }) => {
  return new Promise((resolve, reject) => {
    const doc = new PDFDocument({ layout: "landscape", size: "A4", margin: 40 });
    const buffers = [];

    doc.on("data", (chunk) => buffers.push(chunk));
    doc.on("end", () => resolve(Buffer.concat(buffers)));
    doc.on("error", (err) => reject(err));

    // Outer border
    doc.rect(20, 20, doc.page.width - 40, doc.page.height - 40).stroke("#4F46E5");
    doc.rect(25, 25, doc.page.width - 50, doc.page.height - 50).stroke("#818CF8");

    // Header Title
    doc.moveDown(2);
    doc.fillColor("#1E1B4B").fontSize(32).text("CERTIFICATE OF APPRECIATION", { align: "center" });

    doc.moveDown(1);
    doc.fillColor("#4B5563").fontSize(14).text("THIS IS PROUDLY PRESENTED TO", { align: "center" });

    // Recipient Name
    doc.moveDown(1);
    doc.fillColor("#4F46E5").fontSize(28).text(userName.toUpperCase(), { align: "center" });

    // Details
    doc.moveDown(1);
    doc.fillColor("#374151").fontSize(14).text(
      `For successfully completing ${hoursAwarded} volunteer hour(s) in support of the event:`,
      { align: "center" }
    );

    doc.moveDown(0.5);
    doc.fillColor("#111827").fontSize(20).text(`"${eventTitle}"`, { align: "center" });

    // Footer Info
    doc.moveDown(2);
    const dateFormatted = new Date(issueDate).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric"
    });

    doc.fontSize(10).fillColor("#6B7280").text(`Issue Date: ${dateFormatted}`, 60, doc.page.height - 90);
    doc.text(`Certificate No: ${certificateNumber}`, doc.page.width - 250, doc.page.height - 90);

    doc.end();
  });
};

const generateResumeBuffer = async (resumeData, user) => {
  return new Promise((resolve, reject) => {
    const doc = new PDFDocument({ size: "A4", margin: 50 });
    const buffers = [];

    doc.on("data", (chunk) => buffers.push(chunk));
    doc.on("end", () => resolve(Buffer.concat(buffers)));
    doc.on("error", (err) => reject(err));

    // Name & Header
    doc.fillColor("#1E1B4B").fontSize(24).text(user.name);
    doc.fillColor("#6B7280").fontSize(10).text(`${user.email} | Total Volunteer Hours: ${user.volunteerHours}`);
    doc.moveDown(1);

    // Summary
    if (resumeData?.personalDetails?.summary) {
      doc.fillColor("#374151").fontSize(14).text("Summary", { underline: true });
      doc.fontSize(10).text(resumeData.personalDetails.summary);
      doc.moveDown(1);
    }

    // Volunteer Experience
    doc.fillColor("#374151").fontSize(14).text("Volunteer Experience & Community Impact", { underline: true });
    doc.moveDown(0.5);

    if (resumeData?.volunteerExperiences && resumeData.volunteerExperiences.length > 0) {
      resumeData.volunteerExperiences.forEach((exp) => {
        doc.fillColor("#111827").fontSize(11).text(`${exp.eventTitle} - (${exp.hours} Hours logged)`);
        doc.fillColor("#6B7280").fontSize(9).text(`Hosted by: ${exp.organizerName || "Organization"}`);
        if (exp.description) doc.fontSize(9).text(exp.description);
        doc.moveDown(0.5);
      });
    } else {
      doc.fontSize(10).text("No recorded volunteer activities yet.");
    }

    // Badges & Achievements
    doc.moveDown(1);
    doc.fillColor("#374151").fontSize(14).text("Badges & Certifications", { underline: true });
    doc.moveDown(0.5);

    if (user.badges && user.badges.length > 0) {
      user.badges.forEach((b) => {
        doc.fillColor("#4F46E5").fontSize(10).text(`• ${b.icon} ${b.name}: ${b.description}`);
      });
    } else {
      doc.fontSize(10).text("No badges unlocked yet.");
    }

    doc.end();
  });
};

module.exports = {
  generateCertificateBuffer,
  generateResumeBuffer
};
