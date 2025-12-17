import { Authorize } from "./Authorize";
import { MessageUI } from "./MessageUi";

// ui 
// const ulele = document.getElementById("userinfo") as HTMLElement;
// const logoutbtn = document.getElementById("logoutbtn") as HTMLEmbedElement;

// const ulele = document.getElementById("userinfo") as HTMLElement | null ;
// const logoutbtn = document.getElementById("logoutbtn") as HTMLEmbedElement | null;
// if(!ulele || !logoutbtn){
//     throw new Error("Required DOM elements not found");
// }

// const ulele = document.getElementById<HTMLElement>("userinfo") ; //! Error we can use generic with getelemmentbyid (only work with queryselector)
const ulele = document.querySelector<HTMLElement>("#userinfo");
const logoutbtn = document.querySelector<HTMLButtonElement>("#logoutbtn");
if(!ulele || !logoutbtn){
    throw new Error("Required DOM elements not found");
}

const authObj = new Authorize();
const msguiObj = new MessageUI(ulele);

authObj.getUser((data) => {
    if (data) {
        console.log(data);
        msguiObj.userInfo(data);
    }
});

//=> logout 
logoutbtn.addEventListener("click", ():void => {
    authObj.logoutUser();
});
