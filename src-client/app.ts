import "bootstrap" 
import "bootstrap/dist/css/bootstrap.min.css"
import "@fortawesome/fontawesome-free/css/all.min.css";

    
export {}; //prevents global redclare
//! TS2451: Cannot redeclare block-scoped variable 'sendBtn'.
// if you see that error that is
// if export script is not exit ts comsume that  variable as global  
// that's why we got error
// if we give that "will assume that is module" 
// if not export (gloabl script), after export (module file)



type HistroyItem = {
    role: "user-input" | "ai-response";
    content: string;
 };


// UI 
const sendBtn = document.getElementById("send-btn") as HTMLButtonElement;
const userinput = document.getElementById("userinput") as HTMLTextAreaElement;
const displayBox = document.getElementById("displaybox") as HTMLDivElement;
const clearhistory = document.getElementById("clear-history") as HTMLAnchorElement;
const spinner = document.getElementById("loading-spinner") as HTMLDivElement;

let lastMessageDiv: HTMLDivElement | null =  null;
let isNewInput: boolean = true;  

function wsURL (pathname: string){
    const isLocal = window.location.hostname === 'localhost'  || window.location.hostname === "127.0.0.1";
    if(isLocal) return `ws://localhost:9000${pathname}` // ws://localhost:9000/ws 
    return `${window.location.protocol === "https:" ? "wss" : "ws"}://${window.location.hostname}${pathname}`; // ws://dataland.com/ws
}

const ws = new WebSocket(wsURL("/wstext"));


ws.onopen = function(){
    console.log("WebSocket connection established");
};

ws.onerror = () => (spinner.style.display = "none");
ws.onclose = () => (spinner.style.display = "none");


ws.onmessage = (event) => {
    const message: string = String(event.data);
    if(displayBox.querySelector('small')) displayBox.innerHTML = "";
    
    if(lastMessageDiv && !isNewInput){
        lastMessageDiv.textContent = (lastMessageDiv.textContent || "") + message; 
        //=> to Local storage 
        saveToLocal("ai-response", message);
    }else{  
        // create  div 
        const div = document.createElement("div");
        div.className = "p-3 ms-3 chat-message ai-response";
        div.textContent = message;
        displayBox.appendChild(div); 
        saveToLocal("ai-response",message);

        lastMessageDiv = div;
        isNewInput = false;
    }
    
    displayBox.scrollTop = displayBox.scrollHeight;
    spinner.style.display = "none";
}

sendBtn.addEventListener('click', (e: Event) => {
    e.preventDefault();

    const input: string = userinput.value.trim();
    if(!input) return; 

    if(displayBox.querySelector('small')) displayBox.innerHTML = "";
    
    const userDiv = document.createElement('div');
    userDiv.className = "p-3 ms-3 chat-message user-input";
    userDiv.textContent = input; 
    displayBox.appendChild(userDiv); 

    ws.send(input);
    saveToLocal('user-input', input); 

    userinput.value = ""; 
    userinput.focus(); 

    lastMessageDiv = null; 
    isNewInput = true;  
    
    displayBox.scrollTop = displayBox.scrollHeight;
    spinner.style.display = 'block'; 
});



window.onload = () => {
    const stored = JSON.parse(localStorage.getItem('chathistory') || "[]") as HistroyItem[];
    console.log(stored);
    if(stored.length === 0) return; 
    displayBox.innerHTML = "";

    let curRole: HistroyItem['role'] | null = null; 
    let curContent: string = "";

    stored.forEach((item,idx) => {
        if(item.role === curRole) curContent += item.content;
        else{ 
            if(curRole) appendMessage(curRole,curContent)
            curRole = item.role;
            curContent = item.content
        } 
        if(curRole && idx === stored.length - 1 ){
            appendMessage(curRole, curContent);
        }
    }); 

    // auto scroll to bottom 
    displayBox.scrollTop = displayBox.scrollHeight;

}

// 18Ap


function appendMessage(role: HistroyItem['role'], content: string){
    const newdiv = document.createElement('div'); 
    newdiv.className = "p-3 ms-3 chat-message "+ role; 
    newdiv.textContent = content; 
    displayBox.appendChild(newdiv)
}


function saveToLocal(role: HistroyItem['role'], content: string){
    const arr = JSON.parse(localStorage.getItem("chathistory") || "[]") as HistroyItem[]
    arr.push({role,content}); 
    localStorage.setItem("chathistory",JSON.stringify(arr));
}  


clearhistory.addEventListener('click', () => {
    localStorage.removeItem("chathistory"); 
    location.reload();
})

























// for localhost
// let ws = new WebSocket("ws://localhost:8000/ws");

// for cloud server https deployment
// let websocketstring: string = '';

// if(window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1"){
//     websocketstring = `ws://localhost:8000/ws`; // local
// }else{
//     websocketstring = `wss://${window.location.hostname}/ws`; // https deployment
// }

// let ws = new WebSocket(websocketstring);


// let lastmessagediv = null;
// let isNewInput = true;

// ws.onopen = function(){
//     console.log("WebSocket connection established");
// };

// ws.onerror = function(err){
//     console.log("WebSocket connection error:",err);
//     document.getElementById("loading-spinner").style.display = "none";
// };


// ws.onclose = function(event){
//     console.log("WebSocket connection closed:",event);
//     document.getElementById("loading-spinner").style.display = "none";
// };


// ws.onmessage = function(event){

//     let message = event.data;
//     // console.log(event);
//     // console.log(message);

//     if(lastmessagediv && !isNewInput){

//         lastmessagediv.textContent += message;

//         savetolocal("ai-response",message); // to localstorage

//     }else{
//         let messagediv = document.createElement("div");
//         messagediv.className = "p-3 ms-3 chat-message ai-response";
//         messagediv.textContent = message;
//         displaybox.appendChild(messagediv);

//         lastmessagediv = messagediv;
//         isNewInput = false;

//     }

//     document.getElementById("loading-spinner").style.display = "none";

// }


// sendbtn.addEventListener("click",function(e){
//     e.preventDefault();
    
//     let getinputval = userinput.value.trim();
    
//     if(getinputval){

//         let userinputdiv = document.createElement("div");
//         userinputdiv.className = "p-3 ms-3 chat-message user-input";
//         userinputdiv.textContent = getinputval;
//         displaybox.appendChild(userinputdiv);

//         ws.send(getinputval); // to websocket
//         savetolocal("user-input",getinputval); // to localstorage

//         userinput.value = "";
//         userinput.focus();


//         lastmessagediv = null;
//         isNewInput = true;

//         document.getElementById("loading-spinner").style.display = "block";
    
//     }
// });



// window.onload = function(){
//     let storagedatas = JSON.parse(localStorage.getItem("chathistory") || "[]");

//     if(storagedatas.length > 0){

//         let currole = null;
//         let curcontent = '';

//         storagedatas.forEach((storagedata,idx)=>{

//             if(storagedata.role === currole){
//                 curcontent += storagedata.content;
//             }else{
//                 // console.log(currole); // undefined

//                 if(currole){
//                     let messagediv = document.createElement("div");
//                     messagediv.className = "p-3 ms-3 chat-message "+ currole;
//                     messagediv.textContent = curcontent;
//                     displaybox.appendChild(messagediv);
//                 }

//                 // start new message
//                 currole = storagedata.role;
//                 curcontent = storagedata.content;

//                 // console.log(currole); // user-input , api-response
//             }

//             // console.log(curcontent);

//             if(idx === storagedatas.length - 1){
//                 let messagediv = document.createElement("div");
//                 messagediv.className = "p-3 ms-3 chat-message "+ currole;
//                 messagediv.textContent = curcontent;
//                 displaybox.appendChild(messagediv);
//             }

//         });

//     }else{
//         displaybox.innerHTML = `<small class="text-muted">How can I help you?</small>`;
//     }
// };

// function savetolocal(role,content){
//     let getdatas = JSON.parse(localStorage.getItem("chathistory") || "[]");
//     getdatas.push({role:role,content:content});
//     localStorage.setItem("chathistory",JSON.stringify(getdatas));
// }

// clearhistory.addEventListener('click',function(){
//     localStorage.removeItem("chathistory");
//     location.reload();
// });