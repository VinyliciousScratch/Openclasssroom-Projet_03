
    button_filter(); 
    get_card(0);
    connection_mode();


async function get_card(idbutton) {
    const works_response = await fetch("http://localhost:5678/api/works");               // lier l'API
    const card = await works_response.json()                                             //données stockées//
    const gallery_list = document.querySelector("#gallery_work")                         //balise de la liste de travaux

    gallery_list.innerHTML = "";                                                         //supprime tout le contenu de la liste

    for (let i = 0; i < card.length; i++) {
        if (card[i].category.id !== idbutton && idbutton !== 0) {                        //Si la carte n'est pas egale au filtre, et si pas egale 0" TOUS"
            continue; //arrête la boucle
        }
        else{
            const WorkfigureElement = document.createElement("figure");                  //WorkfigureElement est défini comme un element "figure"
            const WorkimageElement = document.createElement("img");
            const WorkfigcaptionElement = document.createElement("figcaption");


            WorkimageElement.src = card[i].imageUrl;                                     //source de l'image 
            WorkimageElement.alt = card[i].title;                                        //alt de l'image 
            WorkfigcaptionElement.textContent = card[i].title;                           // texte du figcaption
            

            WorkfigureElement.appendChild(WorkimageElement);                             //les éléments sont rajoutés dans l'élément plus grand qui est le "figure"
            WorkfigureElement.appendChild(WorkfigcaptionElement);

            gallery_list.appendChild(WorkfigureElement);                                 // on rajoute le "figure"
        }
    }


};

async function button_filter(){
    const bouton_response = await fetch("http://localhost:5678/api/categories");
    const bouton = await bouton_response.json();
    const button_list = document.querySelector("#button_list"); //balise de la liste de boutons
    const WorkliElement = document.createElement("li");// est défini comme un element "li"
    const WorkbuttonElement = document.createElement("button");//idem

    //créer le bouton "Tous"
    WorkbuttonElement.textContent = "Tous";
    WorkbuttonElement.className = "button_filter";
    WorkbuttonElement.id = 0;
    WorkbuttonElement.addEventListener("click", function() {get_card(0);desactiverBoutons();WorkbuttonElement.classList.add('active');});
    WorkliElement.appendChild(WorkbuttonElement);
    WorkbuttonElement.classList.add('active');
    button_list.appendChild(WorkliElement);
    WorkbuttonElement.focus();// mets en vert au lancement le bouton "tous"


    for (let i = 0; i < bouton.length; i++){

        const WorkliElement = document.createElement("li");// est défini comme un élément "li"
        const WorkbuttonElement = document.createElement("button");//idem

        WorkbuttonElement.textContent = bouton[i].name;// texte du bouton
        WorkbuttonElement.className = "button_filter";//class du bouton
        WorkbuttonElement.id = bouton[i].id;//id du bouton 
        WorkbuttonElement.addEventListener("click", function () {
        desactiverBoutons();    //à chaque clic ,tout les boutons sont "désactiver"
        get_card(bouton[i].id);
        WorkbuttonElement.classList.add('active');//puis le filtre choisi, s'active quand on clique
        });
        //quand clic appelle la fonction avec l'id du bouton
        WorkliElement.appendChild(WorkbuttonElement);//l'élément "button" est rajouté dans "li"
        
        button_list.appendChild(WorkliElement);// on rajoute le "li" dans la liste


    }

}


function desactiverBoutons() {
    document.querySelectorAll(".button_filter").forEach(btn => {
        btn.classList.remove("active");
    });
}



function login_link(event){
        event.preventDefault();
        const token = localStorage.getItem("token"); 
        if (!token) {//vérifie la présence du token
            window.location.href = "login.html";// si rien login
        }
        else{// si token alors déconnexion
            localStorage.removeItem("token");
            window.location.href = "index.html";
        }
    
    
    
    }
    
///////////////////////////////CONNECTION///////////////////////////////////////////////

async function connection_mode() {
    const token = localStorage.getItem("token"); //donne la valeur dans le répertoire

    if (!token) {//vérifie la présence du token
    console.log("Mode Consultation");// si rien
    }
    else{//si token
        console.log("Mode Edition");
        const header = document.getElementById("main-header"); //décaler le header
        header.classList.add("padding-top");

        //login en logout
        const log_button = document.getElementById("log_button");
        log_button.textContent ="logout";

        //création de la bannière édition
        const banner = document.createElement("div");// créer l'élément qui servira de bannière
        const banner_text =document.createElement("p");//créer l'élément texte
        const icon = document.createElement("i");//créer l'icône

        //modifier icône
        icon.className = "fa-solid fa-pen-to-square icon-white";
        
        //modifier texte de la bannière
        banner_text.classList = "banner_text";
        banner_text.textContent = "Mode édition";

        //modifier bannière
        banner.classList = "banner";

        //rajouter élément à la bannière
        banner.appendChild(icon)
        banner.appendChild(banner_text);

        //rajouter bannière à l'emplacement prévu
        header.prepend(banner);
        
        // cacher la liste
        const button_list = document.querySelector("#button_list"); //balise de la liste de boutons
        button_list.style.visibility = "hidden"; 

        //bouton modifier
        const Mesprojetsline=document.getElementById("Mes_projets");
        const button_modif = document.createElement("button");//idem
        const icon_modify = document.createElement("i");//créer l'icône modifier

        button_modif.textContent = "modifier"; // modifier le texte du bouton
        button_modif.classList =  "modify_button"; // modifier la class

        button_modif.addEventListener("click", function() {toggleModal();modal_gallery()});

        icon_modify.className = "fa-solid fa-pen-to-square icon-black modify_icon"; // l'icône

        Mesprojetsline.classList ="project_container ";

        Mesprojetsline.appendChild(icon_modify); // ajouter l'icône
        Mesprojetsline.appendChild(button_modif); // ajouter le bouton

    }
}


  ///////////////////////////////////////////////////////////////////////////////Modale//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
    

    //Page gallerie photo//

    const modalcontainer = document.querySelector(".modal-container");                   //page entiere de la modale
    const modaloverlay = document.querySelector(".overlay");                             //overlay gris-noir
    const close_modal_btn = document.querySelector(".close_modal_btn");                  //le bouton pour fermer
    const modal = document.querySelector(".modal");                                      //la fenetre
    const h1_modal = document.querySelector(".modal h1")
    
    close_modal_btn.addEventListener("click", () => {                                    //si clic sur le bouton ferme la modale
    close_modal();
    });
        
    modaloverlay.addEventListener("click", () => {                                       //si clic sur l'overlay ferme la modale
    close_modal();
    });

    // bouton ajouter
    const addpicturebtn = document.getElementById("addpicturebtn");
    addpicturebtn.addEventListener("click", function(){ addpicture();});
    addpicturebtn.textContent = "Ajouter une photo";

    // bouton valider
    const validatebtn = document.getElementById("validatebtn");
    validatebtn.classList.add("hidden");
    validatebtn.addEventListener("click", function(){}) // vers la fonction "valider"
    validatebtn.classList.add("notfull");
    validatebtn.textContent = "Valider";

    //formulaire//

    const addpictureForm =document.getElementById("addpictureForm");
    addpictureForm.classList.add("hidden");

    //bouton retour//
    const back_button = document.getElementById("back_button");
    back_button.classList.add("hidden");
    back_button.addEventListener("click", function(){ modal_gallery();
    back_button.classList.add("hidden");
    addpictureForm.remove();
    });

    //Catégories

    load_categories();
    
function toggleModal(){
    modalcontainer.classList.add("active");                                              // fait apparaître la modale
}

async function modal_gallery(){
    const works_response = await fetch("http://localhost:5678/api/works"); 
    const card = await works_response.json()
    
    //apparaitre "ajouter"
    validatebtn.classList.add("hidden");
    addpicturebtn.classList.remove("hidden");

    // supprimer la galerie en cours

    if (document.querySelector("#modal_gallery")) document.querySelector("#modal_gallery").remove();

    //créer la galerie

    const modal_bottom_line = document.querySelector("modal_bottom_line");               // selectionne la barre du bas comme référence
    const modal_gallery_list = document.createElement("div");
    modal_gallery_list.classList ="modal_gallery";                                       
    modal_gallery_list.id ="modal_gallery";                                             

    modal.insertBefore(modal_gallery_list, modal_bottom_line);                           // insère avant la barre

     //changer le titre
    
    const modal_title  = document.querySelector(".modal h1"); // titre de la fenêtre " galerie"
    modal_title.textContent = "Galerie photo";//Rajouter le titre

    //supprime tout le contenu de la liste
    modal_gallery_list.innerHTML = "";  

    for (let i = 0; i < card.length; i++) {
        const WorkfigureElement = document.createElement("figure");
        const WorkimageElement = document.createElement("img");
        const delete_button = document.createElement("button");//créer le bouton delete
        const icon = document.createElement("i");//créer l'icône

        WorkimageElement.src = card[i].imageUrl; //source de l'image 
        WorkimageElement.alt = card[i].title;//alt de l'image                 

        delete_button.classList.add("delete_button");
        delete_button.id = card[i].id
        delete_button.addEventListener("click", function() {delete_card(delete_button.id);});
        icon.className = "fa-solid fa-trash-can";

        
        WorkfigureElement.appendChild(WorkimageElement);                                 //les éléments sont rajoutés dans l'élément plus grand qui est le "figure"
        delete_button.appendChild(icon);                                                 //ajoute l'icone de "poubelle" au bouton
        WorkfigureElement.appendChild(delete_button);                                    //le bouton à la carte

        modal_gallery_list.appendChild(WorkfigureElement);                               // on rajoute le "figure"
    }
}

async function delete_card(delete_button) {
    console.log(delete_button);
    
    const token =  localStorage.getItem("token"); 
    const send = await fetch(`http://localhost:5678/api/works/${delete_button}`,{        // Dans le cas de "DELETE" l'id est contenu dans le lien fetch
        method:"DELETE",                                                                 //interaction avec le serveur
        headers: {"Authorization": `Bearer ${token}`}
    });

    
    console.log("Réponse serveur :", send.status);

    if(send.status === 204 ||send.status === 200){ //Image supprimer
        get_card(0)
        modal_gallery()
        console.log("élément supprimée");
    }

    if(send.status === 401){ 
        console.log("non autorisé");
    }

    if(send.status === 500){ 
        console.log("comportement inattendu");
    }

}

//Page ajouter//

function addpicture() {
    console.log("add_picture");

    //Retirer la galerie

    const modal_gallery_list = document.querySelector("#modal_gallery");//balise de la liste de travaux
    if (modal_gallery_list) modal_gallery_list.remove();

    //Bouton valider
    addpicturebtn.classList.add("hidden")
    validatebtn.classList.remove("hidden");

    //changer le titre
    
    const modal_title  = document.querySelector(".modal h1");
    modal_title.textContent = "Ajout photo";

    //afficher le formulaire
    modal.appendChild(addpictureForm);
    addpictureForm.classList.remove("hidden");

    //bouton retour
    
    back_button.classList.remove("hidden");


}
  
function close_modal(){                                                                  ///Fermer la modale///

    const modal_gallery_list = document.querySelector("#modal_gallery");

    modalcontainer.classList.remove("active");                                           // retire le container
    reset_form();                                                                        // appelle la fonction pour nettoyer le formulaire

    if  (modal_gallery_list) modal_gallery_list.remove();

    if (addpictureForm) addpictureForm.remove();

    back_button.classList.add("hidden");
    uploadbtn.classList.remove("opacity");

}

async function load_categories(){                                                        // Catégories récupérées dynamiquement
    const categories_response = await fetch("http://localhost:5678/api/categories");
    const categories_list = await categories_response.json();

    const select = document.getElementById("categoryInput");

    categories_list.forEach(function(category){
        const option = document.createElement("option");
        option.value = category.id;
        option.textContent =category.name;
        select.appendChild(option);

    })



}
//////////////////////////////Envoyer//////////////////////////////

async function send_new_work(event){
    event.preventDefault(); 
    const token =  localStorage.getItem("token"); 
    const formulaire = document.getElementById("addpictureForm");
    const formData = new FormData(formulaire);                                           // Créer un "formdata"

    for (let [key, value] of formData.entries()) {
        if (!value || (value instanceof File && value.size === 0)) {
            alert(`La clé "${key}" est vide !`);
            return;
        }
    }
    const send = await fetch("http://localhost:5678/api/works",{                         // envoyer
    method:"POST", 
    headers: {"Authorization": `Bearer ${token}`},
    body: formData

    });
    validatebtn.classList.add("notfull");                                                //formulaire vide remettre le bouton en gris
    get_card(0);
    

    // Réponses en cas d'erreurs //
    console.log(send.status);

    if(send.status === 201){ 
        console.log("élément créer");
    }

    if(send.status === 400){ 
        console.log("requête invalide");
        alert("requête invalide");
    }

    if(send.status === 401){ 
        console.log("non autorisé");
        alert("non autorisé");
    }

    if(send.status === 500){ 
        console.log("comportement inattendu");
        alert("comportement inattendu");
    }

    close_modal();                                                                            

}

//////////////////////////Preview Image///////////////////////////////////////////

const fileInput = document.getElementById("fileUpload");
const imagePreview = document.getElementById("imgPreview");
const uploadbtn = document.getElementById("upload-btn");
const allowedTypes = ["image/jpeg","image/png"];


fileInput.addEventListener('change', function(){
    const file = fileInput.files[0];  
    const maxSize = 4 * 1024 * 1024;                                                      // 1024 *1024 pour 1Mo -  1Mo *4 pour 4Mo
    
    
    
    if(!allowedTypes.includes(file.type)){                                               //includes renvoie une valeur bool du tableaus
        fileInput.value = "";
        alert("Format de fichier non supporté. Veuillez utiliser un JPG, PNG");
    }                                                                    
    
    
    if(file.size > maxSize) {                                                           
        fileInput.value = "";                                                            //efface l'image de l'input
        alert("L’image est trop volumineuse");
        return;
    }
    

    if (file){                                                                           //pour éviter le undefined si aucun fichier
        const imageUrl =URL.createObjectURL(file);                                       // créer URL temporaire , cible le fichier sur le pc
        imagePreview.src =imageUrl;
        imagePreview.classList.add("active");
        uploadbtn.classList.add("opacity");
    }                                       

    formulaire_verification()                                                            

})
 ///////////////////////////Nettoyage du formulaire///////////////////////////////////
function reset_form(){                                                                   //Nettoyage du formulaire
    const formulaire = document.getElementById("addpictureForm");
    if(formulaire){formulaire.reset()};
    imagePreview.src="";
    imagePreview.classList.remove("active");
    uploadbtn.classList.remove("opacity");

}

////////visuel bouton valider du formulaire///////////////////

const titleInputadd = document.getElementById("titleInput");

titleInputadd.addEventListener('input', function(){formulaire_verification()});          //appeler à chaque frappe

function formulaire_verification(){
    
    const formulaire = document.getElementById("addpictureForm");
    const formData = new FormData(formulaire);                                           
  
    for (let [key, value] of formData.entries()) {
        if (!value || (value instanceof File && value.size === 0)) {                     // vérifie si la valeur des clés est vide ou si aucun fichier n'est sélectionné
            validatebtn.classList.add("notfull");                                        //btn gris gardé
            return;
        }
    }
    console.log("Formulaire prêt");
    validatebtn.classList.remove("notfull");                                             //btn vert
}