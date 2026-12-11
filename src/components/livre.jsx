export default function Livre(props){
//Thamyka

// variable de livre bibliothequye


const gun = "im dropping the heat";


    return(

        
         <div>
            <div className="divLivre" tabIndex={0}>
                <section id="infoHaut">
                <img  className="imgLitt" src={props.src} alt={props.alt} />
                <h1 tabIndex={0}>{props.nom}</h1> 
                <p>{props.id}</p>
                <p id="date" tabIndex={0}> {props.date} </p>
                </section>
       
        <p tabIndex={0} >{props.description}</p> 
        </div>

        </div>
    )
} 