import { formatDistance } from "date-fns/formatDistance";
import { chatMessage } from "./Chatroom";
import { format } from "date-fns";
import { User } from "firebase/auth";

export class MessageUI {

    private ul: HTMLElement;

    constructor(ul: HTMLElement) {
        this.ul = ul
    }

    // clear li 
    clearli(): void {
        this.ul.innerHTML = "";
    }


    // render li
    renderli(dataobj: chatMessage): void {

        // console.log(dataobj);

        //=> Method 1 using cdn link (we have to call like that)
        // const when = (window as any).dateFns.formatDistance(dataobj.createdAt.toDate(), new Date(), { addSuffix: true }); // {addSuffix:true} = ago

        //=> Method 2 install npm packages 
        const when = formatDistance(dataobj.createdAt.toDate(), new Date(), { addSuffix: true });


        const htmllitag = `
            <li class="list-group-item">
                <span class="username">${dataobj.username}</span>
                <span class="message">${dataobj.message}</span>
                <div class="time">${when}</div>
            </li>
        `;

        this.ul.innerHTML += htmllitag;
    }

    userInfo(data: User):void {

        console.log(data);

        const uid: string = data.uid;
        const email: string = data.email ?? "No Email";
        const fullname: string = data.displayName ?? "Anonymous";
        const photourl: string = data.photoURL ?? "https://static.thenounproject.com/65476-200.png"; 
        const createdtime: string = data.metadata.creationTime ?? "Unknown";

        // cdn
        const formatteddate =  createdtime !== 'Unknown' ? format(new Date(createdtime), "dd MMM yyyy") : createdtime;

        const html = `
            <li class="list-group-item"><img src="${photourl}" width="50" alt="Profile Picture" /></li>
            <li class="list-group-item">UID : ${uid}</li>
            <li class="list-group-item">Display Name : ${fullname}</li>
            <li class="list-group-item">Email : ${email}</li>
            <li class="list-group-item">Created At : ${formatteddate}</li>
        `;

        this.ul.innerHTML = html;
    }

}


