
async function send_login(event) {
    event.preventDefault();                                                              //Empêche le formulaire de recharger la page

    const email = document.getElementById("email").value                              
    const password = document.getElementById("password").value

    console.log(email, password);

   const response = await fetch("http://localhost:5678/api/users/login",{
        method:"POST",                                                                   
        headers: {"Content-Type": "application/json"},                                   //Le serveur attend du JSON
        body: JSON.stringify  ({                                                         //Transforme le javascript en json 
            "email": email,
            "password":password
        })

   });

    const data = await response.json();                                                  
    console.log("Réponse serveur :", data);


    if(response.status === 404){                                                         //Utilisateur incorrect

        document.getElementById("email").value = "";                                     
        document.getElementById("password").value = "";                                  
        document.getElementById("email").placeholder = "Utilisateur incorrect";         


    }

    if(response.status === 401){                                                         //Mot de passe incorrect

        document.getElementById("password").value = "";
        document.getElementById("password").placeholder = "Mot de passe incorrect";


    }


    if(response.status === 200){                                                         //Connexion réussie, Redirection
        localStorage.setItem("token", data.token);
        window.location.href = "index.html";
    }

}
