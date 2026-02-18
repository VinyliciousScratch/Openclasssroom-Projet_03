
async function send_login(event) {
    event.preventDefault();                                                              //empeche le rechargement automatique de la page

    const email = document.getElementById("email").value                                 //récupère la valeur contenue dans l'élément ciblé
    const password = document.getElementById("password").value

    console.log(email, password);

   const response = await fetch("http://localhost:5678/api/users/login",{
        method:"POST",                                                                   //interaction avec le serveur
        headers: {"Content-Type": "application/json"},                                   //Type de format envoyer
        body: JSON.stringify  ({                                                         //contenu du "message","JSON.stringify" transforme le javascript en json 
            "email": email,
            "password":password
        })

   });

    const data = await response.json();                                                  // le token
    console.log("Réponse serveur :", data);


    if(response.status === 404){                                                         //utilisateur incorrect

        document.getElementById("email").value = "";                                     //efface l'email écrit
        document.getElementById("password").value = "";                                  //efface le mot de passe
        document.getElementById("email").placeholder = "Utilisateur incorrect";          // mets en fond le message


    }

    if(response.status === 401){                                                         //Mot de passe incorrect

        document.getElementById("password").value = "";
        document.getElementById("password").placeholder = "Mot de passe incorrect";


    }


    if(response.status === 200){                                                         //redirection, connexion réussie
        localStorage.setItem("token", data.token);
        window.location.href = "index.html";
    }

}
