import { Authorize } from "./Authorize";

// UI elements 
const signinform = document.getElementById("signinform") as HTMLFormElement | null;
const googleloginbtn = document.getElementById("googleloginbtn") as HTMLButtonElement | null;
if (!signinform || !googleloginbtn) {
    throw new Error("One or more element are missing");
}

const authObj = new Authorize();

//=> email/password login 
signinform.addEventListener("submit", (e) => {
    e.preventDefault();

    const emailinput = document.getElementById("signinemail") as HTMLInputElement | null;
    const passwordinput = document.getElementById("signinpassword") as HTMLInputElement | null;
    if(!emailinput || !passwordinput){
        throw new Error("Form inputs are missngI")
    }
    const email: string = emailinput.value.trim();

    const password: string = passwordinput.value.trim();

    if (!email || !password) {
        alert("Please enter both email and password");
        return;
    };

    authObj.loginUser(email, password);
});

//=>  google login 
googleloginbtn.addEventListener("click", () => {
    authObj.googleLogin();
})