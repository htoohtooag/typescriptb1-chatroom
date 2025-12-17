import { Authorize } from "./Authorize";

const authObj = new Authorize();

// const signupForm = document.querySelector("#signupform") as HTMLFormElement | null; 
const signupForm = document.querySelector<HTMLFormElement>("#signupform");

if (!signupForm) {
    throw new Error("Sign up from not found");
}

//=> Method 1
// signupForm.addEventListener("submit", (e: SubmitEvent) => {
//     e.preventDefault();

//     // (we have to decare ourtarget because 
//     //     e.target.fullname  // ❌ 'fullname' does not exist on EventTarget
//     // )
//     // const fullname = (e.target.fullname as HTMLInputElement).value.trim();
//     // const email = (e.target.email as HTMLInputElement).value.trim();
//     // const password = (e.target.password as HTMLInputElement).value.trim();

//     const form = e.target as HTMLFormElement;
//     //=> Method 1 
//     e.preventDefault();

//     // const form = e.target as HTMLFormElement;
//     // const fullnameinput = form.fullname as HTMLInputElement
//     // const fullname: string = fullnameinput.value.trim();
//     // const email: string = (form.email as HTMLInputElement).value.trim();
//     // const password: string = (form.password as HTMLInputElement).value.trim();
//     // authObj.registerUser(fullname, email, password);

//     //=> Method 2
//     const fullnameinput = form.querySelector<HTMLInputElement>('input[name="fullname"]');
//     const emailinput = form.querySelector<HTMLInputElement>('input[name="email"]');
//     const passwordinput = form.querySelector<HTMLInputElement>('input[name="password"]');
//     if (!fullnameinput || !emailinput || !passwordinput) {
//         throw new Error("One or more input fileds are missng");
//     };

//     const fullname: string = fullnameinput.value.trim();
//     const email: string = emailinput.value.trim();
//     const password: string = passwordinput.value.trim();

//     if(!fullname || !email || !password){
//         alert("All fields are required");
//         return;
//     };

//     authObj.registerUser(fullname, email, password);
// });

// =>  Meehtod 2 
signupForm.addEventListener("submit", (e: SubmitEvent) => {
    e.preventDefault();

    const form = e.target as HTMLFormElement;
    const formData = new FormData(form);
    e.preventDefault();


    const fullname = String(formData.get('fullname') ??  "").trim();
    const email = String(formData.get('email') ??  "").trim();
    const password = String(formData.get('password') ??  "").trim();


    if(!fullname || !email || !password){
        alert("All fields are required");
        return;
    };

    authObj.registerUser(fullname, email, password);
});







//=> inhtml have to have name att (method 2)
// signupForm.addEventListener("submit", (e: SubmitEvent) => {
//   e.preventDefault();

//   const form = e.currentTarget as HTMLFormElement;

//   const fullname = (form.elements.namedItem("fullname") as HTMLInputElement).value.trim();
//   const email = (form.elements.namedItem("email") as HTMLInputElement).value.trim();
//   const password = (form.elements.namedItem("password") as HTMLInputElement).value.trim();

//   authObj.registerUser(fullname, email, password);
// });
