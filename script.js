function generateLetter() {
    const firmName = document.getElementById("firmName").value;
    const address = document.getElementById("address").value;
    const refNo = document.getElementById("refNo").value;
    const date = document.getElementById("date").value;
    const subject = document.getElementById("subject").value;
    const copyTo = document.getElementById("copyTo").value;
    const headerTitle = window.headerTitle || "NORTH WESTERN RAILWAY";
    const officeAddress = window.officeAddress || "Headquarter Office,\nNear Jawahar Circle,\nMalviya Nagar,\nJaipur-302017";
    const bodyText = window.bodyText || "This is with reference to the above subject.\n\nWe would like to inform you that [write your standard paragraph here].\nYou can keep this paragraph fixed and only change the input fields above for each new letter.";

    const copyList = copyTo
        .split(",")
        .map(name => name.trim())
        .filter(name => name !== "")
        .map(name => `• ${name}`)
        .join("\n");

    const rightAlign = (text, width = 70) => {
        const line = text.trim();
        const pad = width - line.length;
        return pad > 0 ? ' '.repeat(pad) + line : line;
    };
    const alignedAddr = officeAddress.split('\n').map(l => rightAlign(l)).join('\n');

    const letter = `
${rightAlign(headerTitle)}

${alignedAddr}

No.${refNo.padEnd(50)} Date: ${date}

M/s ${firmName}
${address}

Sub.: ${subject}

Dear Sir/Madam,

${bodyText}

Thanking you.

Yours faithfully,

${window.signatory || 'Authorized Signatory'}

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

function parseChatVariables(text) {
    text = (text || "").trim();
    if (!text) return {};
    // Try JSON first
    try {
        const obj = JSON.parse(text);
        return obj;
    } catch (e) {
        // fallback to key: value lines
    }

    const lines = text.split(/\r?\n/);
    const out = {};
    let multiKey = null;
    for (let raw of lines) {
        if (!raw.trim()) continue;
        const idx = raw.indexOf(":");
        if (idx === -1) {
            // continuation line for previous key
            if (multiKey) out[multiKey] += '\n' + raw.trim();
            continue;
        }
        const key = raw.slice(0, idx).trim();
        const val = raw.slice(idx + 1).trim();
        const k = key.replace(/[^a-zA-Z0-9_]/g, '');
        out[k] = val;
        multiKey = k;
    }
    return out;
}

function applyChatVars() {
    const text = document.getElementById('chatVars').value;
    const vars = parseChatVariables(text);
    // Map discoverable keys to form fields / globals
    if (vars.firmName) document.getElementById('firmName').value = vars.firmName;
    if (vars.address) document.getElementById('address').value = vars.address;
    if (vars.refNo) document.getElementById('refNo').value = vars.refNo;
    if (vars.date) document.getElementById('date').value = vars.date;
    if (vars.subject) document.getElementById('subject').value = vars.subject;
    if (vars.copyTo) document.getElementById('copyTo').value = vars.copyTo;
    if (vars.body) window.bodyText = vars.body;
    if (vars.headerTitle) window.headerTitle = vars.headerTitle;
    if (vars.officeAddress) window.officeAddress = vars.officeAddress;
    if (vars.signatory) window.signatory = vars.signatory;
    // If any unknown keys present, store them globally for template access
    for (const k in vars) {
        if (!['firmName','address','refNo','date','subject','copyTo','body','headerTitle','officeAddress','signatory'].includes(k)) {
            window[k] = vars[k];
        }
    }
    // regenerate preview
    generateLetter();
}
