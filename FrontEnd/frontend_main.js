
if (document.querySelector("#button_list")) {
    button_filter(); //si les éléments existent appeler la fonction
}
if (document.querySelector("#gallery_work")) {
    get_card(0);
}


async function get_card(idbutton) {
    const works_response = await fetch("http://localhost:5678/api/works"); // lier l'API
    const card = await works_response.json()//données stockées//
    const gallery_list = document.querySelector("#gallery_work")//balise de la liste de travaux
    console.log(idbutton);

    gallery_list.innerHTML = ""; //supprime tout le contenu de la liste

    for (let i = 0; i < card.length; i++) {
        if (card[i].category.id !== idbutton && idbutton !== 0) {//Si la carte n'est pas egale au filtre, et si pas egale 0" TOUS"
            continue; //arrête la boucle
        }
        else{
            const WorkfigureElement = document.createElement("figure"); //WorkfigureElement est défini comme un element "figure"
            const WorkimageElement = document.createElement("img");//idem
            const WorkfigcaptionElement = document.createElement("figcaption");//idem


            WorkimageElement.src = card[i].imageUrl; //source de l'image 
            WorkimageElement.alt = card[i].title;//alt de l'image 
            WorkfigcaptionElement.textContent = card[i].title;// texte du figcaption

            WorkfigureElement.appendChild(WorkimageElement);//les éléments sont rajoutés dans l'élément plus grand qui est le "figure"
            WorkfigureElement.appendChild(WorkfigcaptionElement);

            gallery_list.appendChild(WorkfigureElement);// on rajoute le "figure"
        }
    }


};

async function button_filter(){
    const bouton_response = await fetch("http://localhost:5678/api/categories");// lier l'API
    const bouton = await bouton_response.json();// //données stockées//
    const button_list = document.querySelector("#button_list"); //balise de la liste de boutons
    const WorkliElement = document.createElement("li");// est défini comme un element "li"
    const WorkbuttonElement = document.createElement("button");//idem

    //créer le bouton "Tous"
    WorkbuttonElement.textContent = "Tous";
    WorkbuttonElement.className = "button_filter";
    WorkbuttonElement.id = 0;
    WorkbuttonElement.addEventListener("click", function() {get_card(0);});
        

    WorkliElement.appendChild(WorkbuttonElement);

    button_list.appendChild(WorkliElement);


    for (let i = 0; i < bouton.length; i++){

        const WorkliElement = document.createElement("li");// est défini comme un élément "li"
        const WorkbuttonElement = document.createElement("button");//idem

        WorkbuttonElement.textContent = bouton[i].name;// texte du bouton
        WorkbuttonElement.className = "button_filter";//class du bouton
        WorkbuttonElement.id = bouton[i].id//id du bouton 
        WorkbuttonElement.addEventListener("click", function() {get_card(bouton[i].id);});//quand clic appelle la fonction avec l'id du bouton
        WorkliElement.appendChild(WorkbuttonElement);//l'élément "button" est rajouté dans "li"
        
        button_list.appendChild(WorkliElement);// on rajoute le "li" dans la liste


    }

}






async function send_login(event) {
    event.preventDefault();//empeche le rechargement automatique de la page

    const email = document.getElementById("email").value //récupère la valeur contenue dans l'élément ciblé
    const password = document.getElementById("password").value

    console.log(email, password);

   const response = await fetch("http://localhost:5678/api/users/login",{
        method:"POST", //interaction avec le serveur
        headers: {"Content-Type": "application/json"},//Type de format que j'envoie
        body: JSON.stringify  ({//contenu du "message","JSON.stringify" transforme le javascript en json 
            "email": email,
            "password":password
        })

   });




    const data = await response.json();// le token
    console.log("Réponse serveur :", data);


    if(response.status === 404){ //utilisateur incorrect

        document.getElementById("email").value = "";//efface l'email écrit
        document.getElementById("password").value = "";//efface le mot de passe
        document.getElementById("email").placeholder = "Utilisateur incorrect"; // mets en fond le message


    }

    if(response.status === 401){ //Mot de passe incorrect

        document.getElementById("password").value = "";
        document.getElementById("password").placeholder = "Mot de passe incorrect";


    }


    if(response.status === 200){ //redirection, connexion réussie
        window.location.href = "index.html";

    }






}
