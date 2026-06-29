// Get elements from DOM
const form = document.getElementById("controls");
const hInput = document.querySelector("#heading-input");
const hOutput = document.querySelector("#heading-output");
const selectEncryptOrDecrypt = document.getElementsByName("code");
const fullNameInput = document.getElementById("full-name");
const yearLevelInput = document.getElementById("year-level");
const courseInput = document.getElementById("course");
const keyInput = document.getElementById("key-n");
const inputText = document.getElementById("input-text");
const outputText = document.getElementById("output-text");
const status = document.getElementById("status");

function updateMode() {
    const selectedOption = Array.from(selectEncryptOrDecrypt).find((option) => option.checked);

    if (selectedOption?.value === "encrypt") {
        hInput.textContent = "Plaintext";
        hOutput.textContent = "Ciphertext";
        inputText.placeholder = "Plaintext will appear here";
        inputText.readOnly = true;
        fullNameInput.disabled = false;
        yearLevelInput.disabled = false;
        courseInput.disabled = false;
        inputText.value = "";
        outputText.value = "";
        status.textContent = "Enter student identity and key, then submit to encrypt.";
    } else {
        hInput.textContent = "Ciphertext";
        hOutput.textContent = "Plaintext";
        inputText.placeholder = "Enter ciphertext to decrypt";
        inputText.readOnly = false;
        fullNameInput.disabled = true;
        yearLevelInput.disabled = true;
        courseInput.disabled = true;
        inputText.value = "";
        outputText.value = "";
        status.textContent = "Enter ciphertext and key, then submit to decrypt.";
    }
}

selectEncryptOrDecrypt.forEach((option) => {
    option.addEventListener("click", updateMode);
});

updateMode();

function buildIdentity(fullName, yearLevel, course) {
    return `${fullName.trim()} | ${yearLevel.trim()} | ${course.trim()}`;
}

function caesarCipher(text, shift, decrypt = false) {
    const offset = ((decrypt ? -shift : shift) % 26 + 26) % 26;
    let result = "";

    for (let i = 0; i < text.length; i++) {
        const char = text[i];
        const code = text.charCodeAt(i);

        if (code >= 65 && code <= 90) {
            result += String.fromCharCode(((code - 65 + offset) % 26) + 65);
        } else if (code >= 97 && code <= 122) {
            result += String.fromCharCode(((code - 97 + offset) % 26) + 97);
        } else {
            result += char;
        }
    }

    return result;
}

form.addEventListener("submit", (event) => {
    event.preventDefault();

    const selectedOption = Array.from(selectEncryptOrDecrypt).find((option) => option.checked);
    const keyValue = parseInt(keyInput.value, 10);

    if (!Number.isInteger(keyValue) || keyValue < 1 || keyValue > 25) {
        status.textContent = "Key N must be a number between 1 and 25.";
        return;
    }

    if (selectedOption?.value === "encrypt") {
        const fullName = fullNameInput.value.trim();
        const yearLevel = yearLevelInput.value.trim();
        const course = courseInput.value.trim();

        if (!fullName || !yearLevel || !course) {
            status.textContent = "Full Name, Year Level, and Course are required for encryption.";
            return;
        }

        const plaintext = buildIdentity(fullName, yearLevel, course);
        inputText.value = plaintext;
        outputText.value = caesarCipher(plaintext, keyValue, false);
        status.textContent = "Encrypted successfully.";
    } else {
        const ciphertext = inputText.value;

        if (!ciphertext) {
            status.textContent = "Ciphertext is required for decryption.";
            return;
        }

        outputText.value = caesarCipher(ciphertext, keyValue, true);
        status.textContent = "Decrypted successfully.";
    }
});
