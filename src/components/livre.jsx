export default function Livre(props){


// variable de livre bibliothequye


const gun = "im dropping the heat";


    return(

        
         <div id={props.id}  >
            <div className="divLivre">
                <div id="infoHaut">
                <img  className="imgLitt" src={props.src} alt={props.alt} />
                <h1>{props.nom}</h1> <p>{props.id}</p>
                <p id="date"> { props.date} </p>
                </div>
       
        <p>{props.description}</p> 
        </div>

        </div>
    )
} 