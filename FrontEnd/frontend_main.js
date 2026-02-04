
button_filter();
récuperer_carte();

async function récuperer_carte() {
    const works_response = await fetch("http://localhost:5678/api/works"); // lier l'API
    const carte = await works_response.json()//données stockées//
    const gallery_list = document.querySelector("#gallery_work")//balise de la liste de travaux


    for (let i = 0; i < carte.length; i++) {
        console.log("IMAGE :", carte[i].imageUrl);

        const WorkfigureElement = document.createElement("figure"); //WorkfigureElement est défini comme un element "figure"
        const WorkimageElement = document.createElement("img");//idem
        const WorkfigcaptionElement = document.createElement("figcaption");//idem


        WorkimageElement.src = carte[i].imageUrl; //source de l'image 
        WorkimageElement.alt = carte[i].title;//alt de l'image 
        WorkfigcaptionElement.textContent = carte[i].title;// texte du figcaption

        WorkfigureElement.appendChild(WorkimageElement);//les éléments sont rajouter dans l'élément plus grnad qui est le "figure"
        WorkfigureElement.appendChild(WorkfigcaptionElement);

        gallery_list.appendChild(WorkfigureElement);// on rajoute le figure
    }


};

async function button_filter(){
    const bouton_response = await fetch("http://localhost:5678/api/categories");// lier l'API
    const bouton = await bouton_response.json();// //données stockées//
    const button_list = document.querySelector("#button_list"); //balise de la liste de boutons
    const WorkliElement = document.createElement("li");//WorkfigureElement est défini comme un element "li"
    const WorkbuttonElement = document.createElement("button");//idem


    WorkbuttonElement.textContent = "Tous";
    WorkbuttonElement.className = "button_filter";
    WorkbuttonElement.addEventListener("click",récuperer_carte());

    WorkliElement.appendChild(WorkbuttonElement);

    button_list.appendChild(WorkliElement);


    for (let i = 0; i < bouton.length; i++){

        const WorkliElement = document.createElement("li");//WorkfigureElement est défini comme un element "li"
        const WorkbuttonElement = document.createElement("button");//idem

        WorkbuttonElement.textContent = bouton[i].name;// texte du bouton
        WorkbuttonElement.className = "button_filter";//class du bouton
        WorkbuttonElement.id = bouton.id
        WorkbuttonElement.addEventListener("click",récuperer_carte());

        WorkliElement.appendChild(WorkbuttonElement);//l'élément "button" est rajouté dans "li"
        
        button_list.appendChild(WorkliElement);// on rajoute le "li" dans la liste


    }

}
