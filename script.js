function generateLetter() {
    const firmName = document.getElementById("firmName").value;
    const address = document.getElementById("address").value;
    const refNo = document.getElementById("refNo").value;
    const date = document.getElementById("date").value;
    const subject = document.getElementById("subject").value;
    const copyTo = document.getElementById("copyTo").value;

    const copyList = copyTo
        .split(",")
        .map(name => name.trim())
        .filter(name => name !== "")
        .map(name => `• ${name}`)
        .join("\n");

    const letter = `
Ref No: ${refNo}                           Date: ${date}

To,
M/s ${firmName}
${address}

Subject: ${subject}

Dear Sir/Madam,

This is with reference to the above subject.

We would like to inform you that [write your standard paragraph here].
You can keep this paragraph fixed and only change the input fields
above for each new letter.

Thanking you.

Yours faithfully,

Authorized Signatory

Copy to:
${copyList}
`;

    document.getElementById("letterPreview").innerText = letter;
}

function downloadWord() {
    const content = document.getElementById("letterPreview").innerText;

    const htmlContent = `
        <html>
        <head><meta charset="utf-8"></head>
        <body>
        <pre style="font-family:Times New Roman; font-size:14pt;">
${content}
        </pre>
        </body>
        </html>`;

    const blob = new Blob(['\ufeff', htmlContent], {
        type: 'application/msword'
    });

    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "letter.doc";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
}
