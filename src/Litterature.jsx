import Test from "./components/test";
import Livre from "./components/livre";
 
 export default function Litterature() {



//   const body = document.getElementById('#bodyLitt');
  
//   body.addEventListener("wheel", (event) => {
//     event.preventDefault();
//     body.scrollLeft += event.deltaY;
    
// });

const livres = [
  {
    id: 0,
    nom: "Jetons de comptabilité mésopotamiens",
    date: "8500–3500 av. J.-C.",
    description: "Des petits objets d'argile utilisés pour compter et représenter des marchandises",
    src: "/littérature/jetons.jpg",
    alt: "Jetons d'argile de la Mésopotamie ancienne"
  },
  {
    id: 1,
    nom: "Écriture proto-cunéiforme",
    date: "3400–3200 av. J.-C.",
    description: "Une des premières formes d'écriture, développée en Mésopotamie",
    src: "/littérature/proto-cuneiforme.jpg",
    alt: "Tablette en écriture proto-cunéiforme"
  },
  {
    id: 2,
    nom: "Hiéroglyphes égyptiens",
    date: "3250–3200 av. J.-C.",
    description: "Un système d'écriture utilisant des symboles représentant des objets, des sons et des idées",
    src: "/littérature/hieroglyphes.jpg",
    alt: "Inscription en hiéroglyphes égyptiens"
  },
  {
    id: 3,
    nom: "Écriture de la vallée de l'Indus",
    date: "2600–1900 av. J.-C.",
    description: "Un système de signes retrouvé sur des sceaux et des objets de la civilisation de l'Indus",
    src: "/littérature/vallee-indus.jpg",
    alt: "Sceau ancien portant des symboles de la vallée de l'Indus"
  },
  {
    id: 4,
    nom: "Textes des pyramides",
    date: "2350 av. J.-C.",
    description: "Des textes religieux gravés dans les pyramides pour accompagner les pharaons dans l'au-delà",
    src: "/littérature/textes-pyramides.jpg",
    alt: "Hiéroglyphes gravés dans une pyramide"
  },
  {
    id: 5,
    nom: "Épopée de Gilgamesh",
    date: "2100 av. J.-C.",
    description: "Un récit ancien racontant les aventures du roi Gilgamesh et sa quête de l'immortalité",
    src: "/littérature/gilgamesh.jpg",
    alt: "Tablette ancienne de l'Épopée de Gilgamesh"
  },
  {
    id: 6,
    nom: "Code de Hammurabi",
    date: "1754 av. J.-C.",
    description: "Un ensemble de lois gravées sur une grande stèle de pierre",
    src: "/littérature/code-hammurabi.jpg",
    alt: "Stèle portant le Code de Hammurabi"
  },
  {
    id: 7,
    nom: "Livre des morts égyptien",
    date: "1550 av. J.-C.",
    description: "Un recueil de formules et de textes destinés à guider les morts dans l'au-delà",
    src: "/littérature/livre-morts.jpg",
    alt: "Papyrus illustré du Livre des morts égyptien"
  },
  {
    id: 8,
    nom: "Inscriptions sur os oraculaires",
    date: "1200 av. J.-C.",
    description: "Des inscriptions gravées sur des os et des carapaces de tortues pour pratiquer la divination",
    src: "/littérature/os-oraculaires.jpg",
    alt: "Os ancien portant des inscriptions chinoises"
  },
  {
    id: 9,
    nom: "Alphabet phénicien",
    date: "1050 av. J.-C.",
    description: "Un alphabet consonantique qui a influencé plusieurs systèmes d'écriture",
    src: "/littérature/alphabet-phenicien.jpg",
    alt: "Inscription en alphabet phénicien"
  },
  {
    id: 10,
    nom: "L'Iliade et L'Odyssée",
    date: "VIIIe siècle av. J.-C.",
    description: "Deux grandes épopées grecques attribuées à Homère",
    src: "/littérature/iliade-odyssee.jpg",
    alt: "Illustration ancienne de L'Iliade et L'Odyssée"
  },
  {
    id: 11,
    nom: "Bible hébraïque",
    date: "Composition sur plusieurs siècles",
    description: "Un ensemble de textes religieux et historiques fondamentaux du judaïsme",
    src: "/littérature/bible-hebraique.jpg",
    alt: "Ancien manuscrit de la Bible hébraïque"
  },
  {
    id: 12,
    nom: "Ramayana",
    date: "Ier millénaire av. J.-C.",
    description: "Une épopée indienne racontant l'histoire du prince Rama",
    src: "/littérature/ramayana.jpg",
    alt: "Illustration traditionnelle du Ramayana"
  },
  {
    id: 13,
    nom: "Les Entretiens de Confucius",
    date: "Ve–IIIe siècle av. J.-C.",
    description: "Un recueil de paroles et d'enseignements attribués au philosophe Confucius",
    src: "/littérature/entretiens-confucius.jpg",
    alt: "Manuscrit ancien des Entretiens de Confucius"
  },
  {
    id: 14,
    nom: "La République",
    date: "375 av. J.-C.",
    description: "Un dialogue philosophique de Platon portant sur la justice et l'organisation de la société",
    src: "/littérature/la-republique.jpg",
    alt: "Couverture de La République de Platon"
  },
  {
    id: 15,
    nom: "L'Énéide",
    date: "19 av. J.-C.",
    description: "Une épopée romaine racontant le voyage du héros Énée",
    src: "/littérature/eneide.jpg",
    alt: "Illustration de L'Énéide"
  },
  {
    id: 16,
    nom: "Nouveau Testament",
    date: "Ier siècle",
    description: "Un ensemble de textes chrétiens racontant notamment la vie et les enseignements de Jésus",
    src: "/littérature/nouveau-testament.jpg",
    alt: "Ancien manuscrit du Nouveau Testament"
  },
  {
    id: 17,
    nom: "Coran",
    date: "VIIe siècle",
    description: "Le texte sacré de l'islam",
    src: "/littérature/coran.jpg",
    alt: "Manuscrit ancien du Coran"
  },
  {
    id: 18,
    nom: "Les Mille et Une Nuits",
    date: "Compilation sur plusieurs siècles",
    description: "Un recueil de contes racontés par Shéhérazade, dont Aladin et Ali Baba",
    src: "/littérature/mille-une-nuits.jpg",
    alt: "Illustration des Mille et Une Nuits"
  },
  {
    id: 19,
    nom: "Le Dit du Genji",
    date: "1000–1012",
    description: "Un roman japonais racontant la vie et les relations amoureuses du prince Genji",
    src: "/littérature/dit-genji.jpg",
    alt: "Illustration ancienne du Dit du Genji"
  },
  {
    id: 20,
    nom: "La Divine Comédie",
    date: "1321",
    description: "Un poème racontant le voyage de Dante à travers l'Enfer, le Purgatoire et le Paradis",
    src: "/littérature/divine-comedie.jpg",
    alt: "Illustration de La Divine Comédie"
  },
  {
    id: 21,
    nom: "Les Contes de Canterbury",
    date: "XIVe siècle",
    description: "Un recueil de récits racontés par des pèlerins pendant leur voyage",
    src: "/littérature/contes-canterbury.jpg",
    alt: "Illustration des Contes de Canterbury"
  },
  {
    id: 22,
    nom: "L'Imitation de Jésus-Christ",
    date: "XVe siècle",
    description: "Un ouvrage religieux proposant des réflexions sur la foi et la vie spirituelle",
    src: "/littérature/imitation-jesus-christ.jpg",
    alt: "Ancien manuscrit de L'Imitation de Jésus-Christ"
  },
  {
    id: 23,
    nom: "Bible de Gutenberg",
    date: "1454–1455",
    description: "L'un des premiers grands livres imprimés en Europe avec des caractères mobiles",
    src: "/littérature/bible-gutenberg.jpg",
    alt: "Page de la Bible de Gutenberg"
  },
  {
    id: 24,
    nom: "Le Prince",
    date: "1532",
    description: "Un traité politique de Nicolas Machiavel sur l'exercice du pouvoir",
    src: "/littérature/le-prince.jpg",
    alt: "Couverture ancienne du Prince de Machiavel"
  },
  {
    id: 25,
    nom: "La Pérégrination vers l'Ouest",
    date: "XVIe siècle",
    description: "Un roman chinois racontant le voyage du moine Xuanzang et de ses compagnons",
    src: "/littérature/peregrination-ouest.jpg",
    alt: "Illustration de La Pérégrination vers l'Ouest"
  },
  {
    id: 26,
    nom: "Don Quichotte",
    date: "1605–1615",
    description: "Un roman racontant les aventures d'un homme qui rêve de devenir chevalier",
    src: "/littérature/don-quichotte.jpg",
    alt: "Illustration de Don Quichotte et Sancho Panza"
  },
  {
    id: 27,
    nom: "Robinson Crusoé",
    date: "1719",
    description: "Un roman racontant la survie d'un homme naufragé sur une île déserte",
    src: "/littérature/robinson-crusoe.jpg",
    alt: "Illustration de Robinson Crusoé sur son île"
  },
  {
    id: 28,
    nom: "Candide",
    date: "1759",
    description: "Un conte philosophique de Voltaire qui critique la société et l'optimisme aveugle",
    src: "/littérature/candide.jpg",
    alt: "Couverture de Candide de Voltaire"
  },
  {
    id: 29,
    nom: "Orgueil et Préjugés",
    date: "1813",
    description: "Un roman de Jane Austen portant sur l'amour, les classes sociales et les préjugés",
    src: "/littérature/orgueil-prejuges.jpg",
    alt: "Couverture d'Orgueil et Préjugés"
  },
  {
    id: 30,
    nom: "Frankenstein",
    date: "1818",
    description: "Un roman de Mary Shelley racontant la création d'une créature par un scientifique",
    src: "/littérature/frankenstein.jpg",
    alt: "Illustration de Frankenstein et de sa créature"
  },
  {
    id: 31,
    nom: "Les Amours de monsieur Vieux Bois",
    date: "Créé en 1827, publié en 1837",
    description: "Une bande dessinée de Rodolphe Töpffer, considérée comme l'une des premières de son genre",
    src: "/littérature/monsieur-vieux-bois.jpg",
    alt: "Page des Amours de monsieur Vieux Bois"
  },
  {
    id: 32,
    nom: "Tintin",
    date: "1929",
    description: "Une série de bandes dessinées racontant les aventures du jeune reporter Tintin",
    src: "/littérature/tintin.jpg",
    alt: "Couverture d'une bande dessinée de Tintin"
  },
  {
    id: 33,
    nom: "Le Petit Prince",
    date: "1943",
    description: "Un conte poétique racontant les rencontres d'un jeune prince venu d'une autre planète",
    src: "/littérature/petit-prince.jpg",
    alt: "Illustration du Petit Prince"
  },
  {
    id: 34,
    nom: "1984",
    date: "1949",
    description: "Un roman dystopique de George Orwell décrivant une société sous surveillance totale",
    src: "/littérature/1984.jpg",
    alt: "Couverture du roman 1984"
  },
  {
    id: 35,
    nom: "Astro Boy",
    date: "1952",
    description: "Un manga mettant en scène un jeune robot doté d'émotions et de pouvoirs extraordinaires",
    src: "/littérature/astro-boy.jpg",
    alt: "Illustration d'Astro Boy"
  },
  {
    id: 36,
    nom: "Astérix",
    date: "1959",
    description: "Une bande dessinée racontant les aventures d'un petit Gaulois et de son ami Obélix",
    src: "/littérature/asterix.jpg",
    alt: "Couverture d'une bande dessinée Astérix"
  },
  {
    id: 37,
    nom: "To Kill a Mockingbird",
    date: "1960",
    description: "Un roman de Harper Lee abordant le racisme et l'injustice dans le sud des États-Unis",
    src: "/littérature/to-kill-a-mockingbird.jpg",
    alt: "Couverture de To Kill a Mockingbird"
  },
  {
    id: 38,
    nom: "In the Sunroom",
    date: "1970",
    description: "Une œuvre associée aux débuts du genre shōnen-ai dans le manga japonais",
    src: "/littérature/in-the-sunroom.jpg",
    alt: "Illustration d'In the Sunroom"
  },
  {
    id: 39,
    nom: "Le Cœur de Thomas",
    date: "1974",
    description: "Un manga de Moto Hagio explorant les sentiments et les relations entre des garçons dans un pensionnat",
    src: "/littérature/coeur-thomas.jpg",
    alt: "Couverture du manga Le Cœur de Thomas"
  },
  {
    id: 40,
    nom: "Kaze to Ki no Uta",
    date: "1976",
    description: "Un manga de Keiko Takemiya abordant les relations amoureuses et les difficultés personnelles",
    src: "/littérature/kaze-ki-no-uta.jpg",
    alt: "Couverture du manga Kaze to Ki no Uta"
  },
  {
    id: 41,
    nom: "Maus",
    date: "1980–1991",
    description: "Un roman graphique d'Art Spiegelman racontant l'histoire de son père pendant la Shoah",
    src: "/littérature/maus.jpg",
    alt: "Couverture du roman graphique Maus"
  },
  {
    id: 42,
    nom: "Akira",
    date: "1982–1990",
    description: "Un manga de science-fiction se déroulant dans un Tokyo futuriste après une catastrophe",
    src: "/littérature/akira.jpg",
    alt: "Couverture du manga Akira"
  },
  {
    id: 43,
    nom: "One Piece",
    date: "1997–en cours",
    description: "Un manga racontant les aventures de Luffy et de son équipage à la recherche du trésor One Piece",
    src: "/littérature/one-piece.jpg",
    alt: "Couverture du manga One Piece"
  },
  {
    id: 44,
    nom: "Speak",
    date: "1999",
    description: "Un roman de Laurie Halse Anderson racontant l'histoire d'une adolescente qui retrouve peu à peu sa voix",
    src: "/littérature/speak.jpg",
    alt: "Couverture du roman Speak de Laurie Halse Anderson"
  },
  {
    id: 45,
    nom: "#SansTabou – Coming in, tome 2",
    date: "2022",
    description: "Un roman graphique qui aborde la découverte de soi et l'identité",
    src: "/littérature/sans-tabou.jpg",
    alt: "Couverture de #SansTabou – Coming in, tome 2"
  }
];

let tableauLivres = [];



for (let i=0; i < livres.length; i++){
  const livre = 
       <Livre
     src={livres[i].src}  alt={livres[i].alt}
     id={livres[i].id}  nom={livres[i].nom}  date={livres[i].date}
     description ={livres[i].description}
     />   
     tableauLivres.push(livre)

    //  console.log(livre)
};


// let kdkdk = document.getElementById('idTest');
// kdkdk.innerHTML=` 
// <div> boo </div>

// `

// const jeSuisPA = [1,
//                   {
//                     id: "amour et make some nois",
//                     date: 2000
//                   },
//                   3,
//                   4,
//                   5,
//                   6,
//                   7,
//                   8];
// console.log(jeSuisPA[1].id);


  return (
    <>
    <div id="corpLitt">
<div> 
        <p>Litterature</p>
      {/* élément pour ce déplacer entre les page */}
     <p><a href="litterature.html">voici le lien vers littérature</a> </p> 
     <p> <a href="motionArt.html">voici le lien vers motionArt</a></p>
     <p> <a href="index.html">voici le lien vers l'art</a> </p>   

     </div>



<div id="idTest">

     <Livre
     description ="rien n'esy gratuit dams la vie"
     id="amour"  nom="amour saint" 
       alt=""  

     />

     <Livre
     description ="maner des raison comme petit déjeunere"
     id="patef"  nom="je suis un pigeon et jaime"  date="2020"
     src="src/Images/litterature/Écriture proto-cunéiforme.jpg"  alt="une chausure de maerde"
     />

    {/* <Livre
     src={livres[0].src}  alt={livres[0].alt}
     id={livres[0].id}  nom={livres[0].nom}  date={livres[0].date}
     description ={livres[0].description}
     /> */}

{tableauLivres}
     
      <Test/>
      <Test/>

      </div>   
      </div>
    </>
  )
}

