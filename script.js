let isLogin = true;

function toggleMode(){
    isLogin = !isLogin;

    document.getElementById("title").innerText =
        isLogin ? "Login" : "Sign Up";

    document.querySelector("button").innerText =
        isLogin ? "Login" : "Create Account";

    document.getElementById("toggleText").innerText =
        isLogin ? "Don't have an account?" : "Already have an account?";

    document.getElementById("message").innerText = "";
}

/* SHA-256 */
async function hashPassword(password){
    const msgBuffer = new TextEncoder().encode(password);
    const hashBuffer = await crypto.subtle.digest("SHA-256", msgBuffer);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    return hashArray.map(b => b.toString(16).padStart(2, "0")).join("");
}

async function handleAuth(){
    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value.trim();
    const message = document.getElementById("message");

    if(!username || !password){
        message.innerText = "All fields required!";
        return;
    }

    const users = JSON.parse(localStorage.getItem("users")) || {};

    if(isLogin){
        if(!users[username]){
            message.innerText = "User not found!";
            return;
        }

        const hashed = await hashPassword(password);

        if(users[username] !== hashed){
            message.innerText = "Wrong password!";
            return;
        }

        localStorage.setItem("sessionUser", username);
        window.location.href = "app.html";   // redirect to app

    } else {
        if(users[username]){
            message.innerText = "Username already exists!";
            return;
        }

        const hashed = await hashPassword(password);
        users[username] = hashed;

        localStorage.setItem("users", JSON.stringify(users));
        message.style.color = "lightgreen";
        message.innerText = "Account created! Please login.";
        toggleMode();
    }
}
