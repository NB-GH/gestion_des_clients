import { useState } from "react";
import $, { event } from "jquery";
import './App.css';

export default function App() {
    const [conseiller, setConseiller] = useState("");
    const [rdv, setRdv] = useState("");
    const handleChange = (e) => {
        setConseiller(e.target.value);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const cal = $(e.target);
        $.fetch({
            type: "POST",
            url: cal.attr("action"),
            data: cal.serialize(),
            success(data) {
                setRdv(data);
            },
        });
    };
    return (
        <div classNameName="App">
            <form action="http://localhost:8000/server.php" method="post" onSubmit={(event) => handleSubmit(event)}>
                <label htmlFor="conseiller">Votre Conseiller Commercial</label>
                <input type="text" name="conseiller" id="conseiller" value={conseiller} onChange={(event) => handleChange(event)} />br
                <button type="submit">Submit</button>
            </form>
            <h1>{rdv}</h1>
        </div>
    );
};


/* H2PROG.COM
const domContainer =document.querySelector('#composant_react');
const rdvs = domContainer.innerHTML;
ReactDOM.render(<Rdvs rdvs={rdvs}/>, domContainer);
className Rdvs extends React.Component {
    constructor(props) {
        super(props);
    }
    render() {
        const rdvs = JSON.parse(this.props.rdvs);
        return (
            <table>
                <tbody>
                    <tr>
                        <td>Id</td>
                        <td>Pwd</td>
                    </tr>
                    {
                        rdvs.map(rdv => {
                            return (
                                <tr key={rdv.id}>
                                    <td>{rdv.id}</td>
                                    <td>{rdv.name}</td>
                                </tr>
                                );
                            }
                        )
                    }
                </tbody>
            </table>
        );
    }
}


*/

/*CERTIQUIZZ


import React, { useState, useEffect } from 'react';

function ListeElementsFetch() {
  const [items, setItems] = useState([]);
  // Idéalement, ajouter aussi des états pour loading et error (vu plus tard)

  useEffect(() => {
    // Définir une fonction async à l'intérieur de l'effet
    const fetchData = async () => {
      try {
        const response = await fetch('https://api.example.com/items'); // Remplacez par votre URL d'API
        
        // fetch ne rejette pas la promesse pour les erreurs HTTP (4xx, 5xx)
        // Il faut vérifier manuellement la propriété 'ok'
        if (!response.ok) {
          throw new Error(`Erreur HTTP: ${response.status}`);
        }

        const data = await response.json(); // Parser le corps de la réponse en JSON
        setItems(data); // Mettre à jour l'état avec les données reçues

      } catch (error) {
        console.error("Erreur lors de la récupération des données:", error);
        // Ici, on mettrait à jour un état d'erreur
      }
    };

    fetchData(); // Appeler la fonction async

    // Le tableau de dépendances vide [] assure que l'effet ne s'exécute qu'au montage
  }, []); 

  return (
    
      Liste des éléments (Fetch)
      
        {items.map(item => (
          {item.name} // Adaptez selon la structure de vos données
        ))}
      
    
  );
}

export default ListeElementsFetch;


*/

/*MREBI.COM


import React, { useState, useEffect, useCallback } from "react";

function GestionPosts() {
const [posts, setPosts] = useState([]);
const [chargement, setChargement] = useState(false);
const [erreur, setErreur] = useState(null);

const chargerPosts = useCallback(async () => {
setChargement(true);
setErreur(null);
try {
const response = await fetch("[https://jsonplaceholder.typicode.com/posts?_limit=5](https://jsonplaceholder.typicode.com/posts?_limit=5)");
if (!response.ok) throw new Error("Impossible de charger les posts");
const data = await response.json();
setPosts(data);
} catch (err) {
setErreur(err.message);
} finally {
setChargement(false);
}
}, []);

useEffect(() => {
chargerPosts();
}, [chargerPosts]);

const supprimerPost = async (id) => {
try {
await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`, { method: "DELETE" });
setPosts((prev) => prev.filter((p) => p.id !== id));
} catch {
alert("Erreur lors de la suppression du post");
}
};

return ( <div> <h2>Gestion des Posts</h2>
{chargement && <p>Chargement...</p>}
{erreur && <p>Erreur : {erreur}</p>} <button onClick={chargerPosts}>Rafraîchir</button> <ul>
{posts.map((post) => ( <li key={post.id}> <strong>{post.title}</strong>
<button onClick={() => supprimerPost(post.id)}>Supprimer</button> </li>
))} </ul> </div>
);
}

export default GestionPosts;

*/
