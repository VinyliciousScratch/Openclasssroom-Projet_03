
    button_filter(); 
    get_card(0);

async function get_card(idbutton) {
    const works_response = await fetch("http://localhost:5678/api/works"); // lier l'API
    const card = await works_response.json()//données stockées//
    const gallery_list = document.querySelector("#gallery_work")//balise de la liste de travaux
    //console.log(idbutton);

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
