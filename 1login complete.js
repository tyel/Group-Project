// minimake sure niya na ang browser ay nakaload na para maprevent yung error
document.addEventListener("DOMContentLoaded", function() {  
    
    // iniistore ng cons ang iinput ng user na un at pass. dito ginakuha yung input fields sa html using their id
    const usernameInput = document.getElementById("login-username");
    const passwordInput = document.getElementById("login-password");

    
    //minomonitor niya yung pagpindot sa keyboard
    if (usernameInput) {
        usernameInput.addEventListener("keypress", function(event) {
            if (event.key === "Enter") {
                event.preventDefault(); 
                 passwordInput.focus(); //after magenter ang user magproproceed siya sa password, and yon yung purpose ng .focus
            }
        });
    }

    // 2. Enter key mula Password diretso Login
    if (passwordInput) {
        passwordInput.addEventListener("keypress", function(event) {
            if (event.key === "Enter") {
                event.preventDefault();
                login(); 
            }
        });
    }
});

function login() {
    var userName = document.getElementById("login-username").value.toLowerCase().trim();
    var password = document.getElementById("login-password").value;
    
    var users = { 
        "chelzea":"fontamillas", 
        "kristel":"forcadas", 
        "fei":"ferrancullo", 
        "cyre":"visca", 
        "john":"munez" 
    };

    if (users[userName] && users[userName] === password) {
        localStorage.setItem("isLoggedIn", "true");
        localStorage.setItem("currentUser", userName);
        window.location.href = "2home complete.html"; 
    } 
    else { 
        alert("Invalid credentials. Try again."); 
    }
}