const usernameInput = document.getElementById('username');
const passwordInput = document.getElementById('password');
const submitBtn = document.getElementById('submit');

// Pre-computed SHA-256 hashes for "admin" and "1234"
// This prevents plain-text credentials from being visible in the source code.
const USER_HASH = "8c6976e5b5410415bde908bd4dee15dfb167a9c873fc4bb8a81f6f2ab448a918";
const PASS_HASH = "03ac674216f3e15c761ee1a5e255f067953623c8b388b4459e13f978d7c846f4";

let areCredentialsValid = false;

async function sha256(string) {
    const utf8 = new TextEncoder().encode(string);
    const hashBuffer = await crypto.subtle.digest('SHA-256', utf8);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    const hashHex = hashArray.map((b) => b.toString(16).padStart(2, '0')).join('');
    return hashHex;
}

async function validate() {
    const u = await sha256(usernameInput.value);
    const p = await sha256(passwordInput.value);
    areCredentialsValid = (u === USER_HASH && p === PASS_HASH);

    if (areCredentialsValid) {
        submitBtn.style.transform = `translateX(0)`;
        submitBtn.style.background = "#0f0"; // Green for access
        submitBtn.style.boxShadow = "0 0 20px #0f0";
        submitBtn.innerText = "ACCESS GRANTED";
    } else {
        submitBtn.style.background = "#0ff";
        submitBtn.style.boxShadow = "0 0 10px #0ff, 0 0 20px #0ff";
        submitBtn.innerText = "Login";
    }
}

function applyTypingEffect(input) {
    input.classList.add('typing');
    clearTimeout(input._glowTimeout);
    input._glowTimeout = setTimeout(() => {
        input.classList.remove('typing');
    }, 300);
}

[usernameInput, passwordInput].forEach(input => {
    input.addEventListener('input', () => {
        applyTypingEffect(input);
        validate();
    });
});

submitBtn.addEventListener('mouseover', () => {
    if (!areCredentialsValid) {
        const x = Math.floor(Math.random() * 300 - 150);
        const y = Math.floor(Math.random() * 300 - 150);
        submitBtn.style.transform = `translate(${x}px, ${y}px)`;
    }
});

submitBtn.addEventListener('click', () => {
    if (areCredentialsValid) {
        window.location.href = "home.html";
    } else {
        // If they manage to click it while invalid (fast mouse?)
        alert('❌ Access Denied: Invalid Credentials');
    }
});
