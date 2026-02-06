const container = document.getElementById("namota");
let pdfLines = [];

// Display on screen
for (let number in namotas) {
    let box = document.createElement("div");
    box.className = "namota-box";

    box.innerHTML = `<div class="namota-title">Table of ${number}</div>`;
    pdfLines.push(`Table of ${number}`);

    namotas[number].forEach(line => {
        box.innerHTML += line + "<br>";
        pdfLines.push(line);
    });

    container.appendChild(box);
    pdfLines.push("");
}

// PDF download
function downloadPDF() {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF("p", "mm", "a4");

    let y = 15;
    doc.setFontSize(16);
    doc.text("Multiplication Table (11–20)", 105, y, { align: "center" });

    y += 12;
    doc.setFontSize(11);

    pdfLines.forEach(text => {
        if (y > 280) {
            doc.addPage();
            y = 15;
        }
        doc.text(text, 15, y);
        y += 7;
    });

    doc.save("multiplication_table_11_20.pdf");
}
