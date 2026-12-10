export default function Livre(props){


// variable de livre bibliothequye


const gun = "im dropping the heat";


    return(



        
         <div id={props.id}  >
            <div class="divLivre">
                <div id="infoHaut">
                <img  class="imgLitt" src={props.src} alt={props.alt} />
                <h1>{props.nom}</h1>
                <p id="date"> { props.date} </p>
                </div>
       
        <p>{props.description}</p> 
        </div>

        </div>
    )
} 