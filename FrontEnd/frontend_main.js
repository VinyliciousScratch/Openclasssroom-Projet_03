

récuperer_carte();

async function récuperer_carte() {
    const works_reponse = await fetch("http://localhost:5678/api/works"); // lier l'API
    const carte = await works_reponse.json()//données stockées//
    const gallery_list = document.querySelector("#gallery_work")//balise de la liste de travaux


    for (let i = 0; i < carte.length; i++) {
        console.log("IMAGE :", carte[i].imageUrl);

        const WorkfigureElement = document.createElement("figure"); //WorkfigureElement est défini comme un element "figure"
        const WorkimageElement = document.createElement("img");//idem
        const WorkfigcaptionElement = document.createElement("figcaption");//idem


        WorkimageElement.src = carte[i].imageUrl; //source de l'image 
        WorkimageElement.alt = carte[i].title;//alt de l'image 
        WorkfigcaptionElement.textContent = carte[i].title;// text du figcaption

        WorkfigureElement.appendChild(WorkimageElement);//les éléments sont rajouter d'ans l'élément plus grnad qui est le "figure"
        WorkfigureElement.appendChild(WorkfigcaptionElement);

        gallery_list.appendChild(WorkfigureElement);// on rajoute le figure
    }


};

