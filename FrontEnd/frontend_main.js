
    button_filter(); 
    get_card(0);
    connection_mode();


async function get_card(idbutton) {
    try{
        const works_response = await fetch("http://localhost:5678/api/works");               // lier l'API
        const card = await works_response.json()                                             //données stockées//
        const gallery_list = document.querySelector("#gallery_work")                         

        gallery_list.innerHTML = "";                                                         

        for (let i = 0; i < card.length; i++) {
            if (card[i].category.id !== idbutton && idbutton !== 0) {                        // Ignore les projets qui ne correspondent pas au filtre (0 = Tous)
                continue;                                                                    //arrête la boucle
            }
            else{
                const WorkfigureElement = document.createElement("figure");                  
                const WorkimageElement = document.createElement("img");
                const WorkfigcaptionElement = document.createElement("figcaption");


                WorkimageElement.src = card[i].imageUrl;                                     
                WorkimageElement.alt = card[i].title;                                        
                WorkfigcaptionElement.textContent = card[i].title;                           
                

                WorkfigureElement.appendChild(WorkimageElement);                            
                WorkfigureElement.appendChild(WorkfigcaptionElement);

                gallery_list.appendChild(WorkfigureElement);                                 
            }
        }
    }
    catch(error){alert("Impossible de se connecter à l'API.");console.log(error);}                                                                            
    
};

async function button_filter(){                                                                                                                         // fonction créer les boutons filtres de la galerie
    try{
        const bouton_response = await fetch("http://localhost:5678/api/categories");
        const bouton = await bouton_response.json();
        const button_list = document.querySelector("#button_list");                                                                                         
        const WorkliElement = document.createElement("li");                                                                                                
        const WorkbuttonElement = document.createElement("button");

        //créer le bouton "Tous"
        WorkbuttonElement.textContent = "Tous";
        WorkbuttonElement.className = "button_filter";
        WorkbuttonElement.id = 0;
        WorkbuttonElement.addEventListener("click", function() {get_card(0);desactiverBoutons();WorkbuttonElement.classList.add('active');});
        WorkliElement.appendChild(WorkbuttonElement);
        WorkbuttonElement.classList.add('active');
        button_list.appendChild(WorkliElement);

        //créer les autres boutons

        for (let i = 0; i < bouton.length; i++){

            const WorkliElement = document.createElement("li");                                                                                             
            const WorkbuttonElement = document.createElement("button");                                                                                     

            WorkbuttonElement.textContent = bouton[i].name;                                                                                                 
            WorkbuttonElement.className = "button_filter";                                                                                                  
            WorkbuttonElement.id = bouton[i].id;                                                                                                            
            WorkbuttonElement.addEventListener("click", function () {
            desactiverBoutons();                                                                                                                        // Active le bouton sélectionné après avoir désactivé les autres
            get_card(bouton[i].id);
            WorkbuttonElement.classList.add('active');                                                                                                      
            });                                                                                                                                             
                                                                                                                                                            
            WorkliElement.appendChild(WorkbuttonElement);                                                                                                   
            
            button_list.appendChild(WorkliElement);                                                                                                         


        }
    }
    catch(error){console.log(error)}
    
}


function desactiverBoutons() {
    document.querySelectorAll(".button_filter").forEach(btn => {
        btn.classList.remove("active");
    });
}



function login_link(event){                                                                                                                             // Redirige vers login si non connecté, sinon déconnecte l'utilisateur
        event.preventDefault();                                                              
        const token = localStorage.getItem("token"); 
        if (!token) {                                                                        
            window.location.href = "login.html";                                             
        }
        else{                                                                                
            localStorage.removeItem("token");
            window.location.href = "index.html";
        }
    
    
    
    }
    
    //CONNECTION//

 function connection_mode() {
    const token = localStorage.getItem("token");                                            

    if (!token) {                                                                           
    console.log("Mode Consultation");                                                       
    }
    else{                                                                                   
        console.log("Mode Edition");

        // Changer le header pour le mode édition
        const header = document.getElementById("main-header");                              
        header.classList.add("padding-top");

        // Changer le bouton login vers logout
        const log_button = document.getElementById("log_button");
        log_button.textContent ="logout";

        // Création de la bannière mode édition
        const banner = document.createElement("div");                                       
        const banner_text =document.createElement("p");                                     
        const icon = document.createElement("i");                                           

        icon.className = "fa-solid fa-pen-to-square icon-white";
        
        banner_text.classList = "banner_text";
        banner_text.textContent = "Mode édition";

        banner.classList = "banner";

        banner.appendChild(icon)
        banner.appendChild(banner_text);
        header.prepend(banner);
        
        // Cacher la liste des boutons de filtre
        const button_list = document.querySelector("#button_list");                         
        button_list.style.visibility = "hidden"; 

        // Ajout des boutons et icônes pour modifier les projets
        const Mesprojetsline=document.getElementById("Mes_projets");
        const button_modif = document.createElement("button");                              
        const icon_modify = document.createElement("i");                                    

        button_modif.textContent = "modifier";                                              
        button_modif.classList =  "modify_button";                                          

        button_modif.addEventListener("click", function() {toggleModal();modal_gallery()});

        icon_modify.className = "fa-solid fa-pen-to-square icon-black modify_icon";         

        Mesprojetsline.classList ="project_container ";

        Mesprojetsline.appendChild(icon_modify);                                            
        Mesprojetsline.appendChild(button_modif);                                           

    }
}


    //Modale//

    const modalcontainer = document.querySelector(".modal-container");                   
    const modaloverlay = document.querySelector(".overlay");                             
    const close_modal_btn = document.querySelector(".close_modal_btn");                  
    const modal = document.querySelector(".modal");                                      
    const h1_modal = document.querySelector(".modal h1")
    
    // Fermer la modale
    close_modal_btn.addEventListener("click", () => {                                    
    close_modal();
    });
        
    modaloverlay.addEventListener("click", () => {                                       
    close_modal();
    });

    // Bouton ajouter une nouvelle photo
    const addpicturebtn = document.getElementById("addpicturebtn");
    addpicturebtn.addEventListener("click", function(){ addpicture();});
    addpicturebtn.textContent = "Ajouter une photo";

    // Bouton valider
    const validatebtn = document.getElementById("validatebtn");
    validatebtn.classList.add("hidden");
    validatebtn.classList.add("notfull");
    validatebtn.textContent = "Valider";

    // Formulaire d'ajout
    const addpictureForm =document.getElementById("addpictureForm");
    addpictureForm.classList.add("hidden");

    //Bouton retour//
    const back_button = document.getElementById("back_button");
    back_button.classList.add("hidden");
    back_button.addEventListener("click", function(){ modal_gallery();
    back_button.classList.add("hidden");
    addpictureForm.remove();
    });

    //Charger les catégories

    load_categories();
    
function toggleModal(){
    modalcontainer.classList.add("active");                                              
}

async function modal_gallery(){                                                                                         //Page gallerie photo//
    const works_response = await fetch("http://localhost:5678/api/works"); 
    const card = await works_response.json()
    
    //Apparaitre le bouton "Ajouter une photo"
    validatebtn.classList.add("hidden");
    addpicturebtn.classList.remove("hidden");

    //Supprimer la galerie existante avant de recréer la nouvelle
    if (document.querySelector("#modal_gallery")) document.querySelector("#modal_gallery").remove();

    //Créer la galerie
    const modal_bottom_line = document.querySelector("modal_bottom_line");                                              
    const modal_gallery_list = document.createElement("div");
    modal_gallery_list.classList ="modal_gallery";                                       
    modal_gallery_list.id ="modal_gallery";                                             

    modal.insertBefore(modal_gallery_list, modal_bottom_line);                                                          

    //Changer le titre de la modale
    const modal_title  = document.querySelector(".modal h1");                                                           
    modal_title.textContent = "Galerie photo";

    modal_gallery_list.innerHTML = "";  

    //Boucle d'ajout
    for (let i = 0; i < card.length; i++) {
        const WorkfigureElement = document.createElement("figure");
        const WorkimageElement = document.createElement("img");
        const delete_button = document.createElement("button");                                                         
        const icon = document.createElement("i");                                                                       

        WorkimageElement.src = card[i].imageUrl;                                                                       
        WorkimageElement.alt = card[i].title;                                                                                         

        delete_button.classList.add("delete_button");
        delete_button.id = card[i].id
        delete_button.addEventListener("click", function() {delete_card(delete_button.id);});
        icon.className = "fa-solid fa-trash-can";

        
        WorkfigureElement.appendChild(WorkimageElement);                                                                 
        delete_button.appendChild(icon);                                                                                
        WorkfigureElement.appendChild(delete_button);                                                                    

        modal_gallery_list.appendChild(WorkfigureElement);                                                              
    }   
}

async function delete_card(delete_button) {
    console.log(delete_button);
    
    const token =  localStorage.getItem("token"); 
    const send = await fetch(`http://localhost:5678/api/works/${delete_button}`,{        // Dans le cas de "DELETE" l'id est contenu dans le lien fetch
        method:"DELETE",                                                                 
        headers: {"Authorization": `Bearer ${token}`}
    });

    
    console.log("Réponse serveur :", send.status);

    if(send.status === 204 ||send.status === 200){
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

    const modal_gallery_list = document.querySelector("#modal_gallery");                
    if (modal_gallery_list) modal_gallery_list.remove();

    //Remplace le bouton de bas de page

    addpicturebtn.classList.add("hidden")
    validatebtn.classList.remove("hidden");

    //Change le titre de la page
    
    const modal_title  = document.querySelector(".modal h1");
    modal_title.textContent = "Ajout photo";

    //Afficher le formulaire
    
    modal.appendChild(addpictureForm);
    addpictureForm.classList.remove("hidden");

    //Bouton retour
    
    back_button.classList.remove("hidden");


}
  

//Ferme et réinitialise la modale//

function close_modal(){                                                                  

    const modal_gallery_list = document.querySelector("#modal_gallery");

    modalcontainer.classList.remove("active");                                           
    reset_form();                                                                       

    if  (modal_gallery_list) modal_gallery_list.remove();

    if (addpictureForm) addpictureForm.remove();

    back_button.classList.add("hidden");
    uploadbtn.classList.remove("opacity");

}

// Catégories récupérées depuis l'API //

async function load_categories(){                                                        
    try{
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
    catch(error){console.log(error)}

}


//Envoyer//

async function send_new_work(event){
    event.preventDefault(); 
    try{
    const token =  localStorage.getItem("token"); 
    const formulaire = document.getElementById("addpictureForm");
    const formData = new FormData(formulaire);                                          

    //Alerte si valeur vide / ou  le fichier est vide

    for (let [key, value] of formData.entries()) {
        if (!value || (value instanceof File && value.size === 0)) {                     
            alert(`La clé "${key}" est vide !`);
            return;
        }
    }
    const send = await fetch("http://localhost:5678/api/works",{                         
    method:"POST", 
    headers: {"Authorization": `Bearer ${token}`},
    body: formData

    });

    //Formulaire vide remettre le bouton en gris

    validatebtn.classList.add("notfull");                                                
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
    }
    catch(error){alert("Impossible de se connecter à l'API.");console.log(error);}

    close_modal();                                                                        

}


const fileInput = document.getElementById("fileUpload");
const imagePreview = document.getElementById("imgPreview");
const uploadbtn = document.getElementById("upload-btn");
const allowedTypes = ["image/jpeg","image/png"];
+

fileInput.addEventListener('change', function(){
    const file = fileInput.files[0];  
    const maxSize = 4 * 1024 * 1024;                                                      // 1024 *1024 pour 1Mo -  1Mo *4 pour 4Mo
    
    
    
    if(!allowedTypes.includes(file.type)){                                               
        fileInput.value = "";
        alert("Format de fichier non supporté. Veuillez utiliser un JPG, PNG");
        return
    }                                                                    
    
    
    if(file.size > maxSize) {                                                           
        fileInput.value = "";                                                            //efface l'image de l'input
        alert("L’image est trop volumineuse");
        return;
    }
    

    if (file){                                                                           //pour éviter le undefined si aucun fichier
        const imageUrl =URL.createObjectURL(file);                                       
        imagePreview.src =imageUrl;
        imagePreview.classList.add("active");
        uploadbtn.classList.add("opacity");
    }                                       

    formulaire_verification()                                                            

})

//Nettoyage du formulaire//

function reset_form(){                                                                   
    const formulaire = document.getElementById("addpictureForm");
    if(formulaire){formulaire.reset()};
    imagePreview.src="";
    imagePreview.classList.remove("active");
    uploadbtn.classList.remove("opacity");

}

//Visuel bouton valider du formulaire//

const titleInputadd = document.getElementById("titleInput");

titleInputadd.addEventListener('input', function(){formulaire_verification()});          

function formulaire_verification(){
    
    const formulaire = document.getElementById("addpictureForm");
    const formData = new FormData(formulaire);                                           
  
    // vérifie si la valeur des clés est vide ou si aucun fichier n'est sélectionné 

    for (let [key, value] of formData.entries()) {
        if (!value || (value instanceof File && value.size === 0)) {                     
            validatebtn.classList.add("notfull");                                        
            return;
        }
    }
    console.log("Formulaire prêt");
    validatebtn.classList.remove("notfull");                                             
} 