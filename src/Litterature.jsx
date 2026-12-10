
import Livre from "./components/livre";
import gsap from "gsap";
import { useGSAP } from '@gsap/react';
import { useRef } from "react";
import { ScrollTrigger } from 'gsap/all'; 

gsap.registerPlugin(useGSAP, ScrollTrigger);

 
 export default function Litterature() {

  const containerRef = useRef();


//liste crée par chat gbt

const livres = [
  {
    id: 0,
    nom: "Jetons de comptabilité mésopotamiens",
    date: "8500–3500 av. J.-C.",
    description: "Petits objets d'argile utilisés pour compter et enregistrer des biens",
    src: "https://old.maa.org/sites/default/files/images/upload_library/46/Swetz_2012_Math_Treasures/Schmandt-Besserat/image003ds-b.jpg",
    alt: "Anciens jetons de comptabilité en argile"
  },
  {
    id: 1,
    nom: "Écriture proto-cunéiforme",
    date: "3400–3200 av. J.-C.",
    description: "Premières formes d'écriture sur des tablettes d'argile",
    src: "https://upload.wikimedia.org/wikipedia/commons/6/6c/Clay_tablet._A_five-day_ration_list._Each_line_of_cunieform_text_mentions_rations_for_one_day._The_sign_for_%22day%22_and_the_numbers_1-5_are_easily_identifiable._Probably_from_Jemdet-Nasr%2C_Iraq._Circa_3000_BCE.jpg",
    alt: "Tablette d'argile avec des inscriptions anciennes"
  },
  {
    id: 2,
    nom: "Hiéroglyphes égyptiens",
    date: "3250–3200 av. J.-C.",
    description: "Système d'écriture composé de signes et de symboles",
    src: "https://tlctv.blob.core.windows.net/upload/files/696a4362-730b-4f72-ac67-42de5b0abaad.jpg",
    alt: "Hiéroglyphes gravés sur une paroi de pierre"
  },
  {
    id: 3,
    nom: "Écriture de la vallée de l'Indus",
    date: "2600–1900 av. J.-C.",
    description: "Symboles retrouvés sur des sceaux et des objets anciens",
    src: null,
    alt: "Sceau ancien portant des symboles de la vallée de l'Indus"
  },
  {
    id: 4,
    nom: "Textes des pyramides",
    date: "2350 av. J.-C.",
    description: "Textes religieux gravés dans les pyramides égyptiennes",
    src: null,
    alt: "Textes anciens gravés sur les murs d'une pyramide"
  },
  {
    id: 5,
    nom: "Épopée de Gilgamesh",
    date: "2100 av. J.-C.",
    description: "Récit ancien racontant les aventures du roi Gilgamesh",
    src: "https://afisha.london/wp-content/uploads/2022/09/Glinyanaya-tablichka-fragment-Eposa-o-Gilgameshe-The-Trustees-of-the-British-Museum-1.jpg",
    alt: "Fragment de tablette d'argile de l'Épopée de Gilgamesh"
  },
  {
    id: 6,
    nom: "Code de Hammurabi",
    date: "1754 av. J.-C.",
    description: "Recueil de lois gravées sur une grande stèle",
    src: "https://media.routard.com/image/90/3/pt67567.1276903.w740.jpg",
    alt: "Stèle du Code de Hammurabi"
  },
  {
    id: 7,
    nom: "Livre des morts égyptien",
    date: "1550 av. J.-C.",
    description: "Textes et illustrations accompagnant les défunts dans l'au-delà",
    src: "https://www.meisterdrucke.fr/kunstwerke/1260px/Egyptian_Egyptian_-_Egyptian_antiquite_the_weighing_of_souls_%28psychostasis%29_Papyrus_of_a_Book_of_the_-_%28MeisterDrucke-1067321%29.jpg",
    alt: "Papyrus illustré du Livre des morts égyptien"
  },
  {
    id: 8,
    nom: "Inscriptions sur os oraculaires",
    date: "1200 av. J.-C.",
    description: "Inscriptions chinoises utilisées pour la divination",
    src: "https://historytoknow.com/wp-content/uploads/2019/04/main-qimg-a7f85da0fe25c4b54133f5b643180823-1.jpg",
    alt: "Os oraculaire portant des inscriptions chinoises"
  },
  {
    id: 9,
    nom: "Alphabet phénicien",
    date: "1050 av. J.-C.",
    description: "Alphabet ancien ayant influencé plusieurs systèmes d'écriture",
    src: null,
    alt: "Inscription ancienne en alphabet phénicien"
  },
  {
    id: 10,
    nom: "L'Iliade et L'Odyssée",
    date: "VIIIe siècle av. J.-C.",
    description: "Deux grandes épopées attribuées à Homère",
    src: "https://apps.lib.umich.edu/online-exhibits/files/fullsize/c9418a155ee27e1c105eb708838bf3ed.jpg",
    alt: "Manuscrit ancien de l'Iliade"
  },
  {
    id: 11,
    nom: "Bible hébraïque",
    date: "Composition sur plusieurs siècles",
    description: "Ensemble de textes religieux et historiques",
    src: "https://www.loc.gov/exhibits/scrolls/images/hosea-b.jpg",
    alt: "Fragment ancien d'un manuscrit biblique"
  },
  {
    id: 12,
    nom: "Ramayana",
    date: "Ier millénaire av. J.-C.",
    description: "Épopée indienne racontant le voyage de Rama",
    src: "https://www.christies.com/img/LotImages/2018/CKS/2018_CKS_15504_0076_000%28an_important_illustrated_manuscript_of_the_ramayana_of_tulsi_das_signe%29.jpg",
    alt: "Manuscrit illustré du Ramayana"
  },
  {
    id: 13,
    nom: "Les Entretiens de Confucius",
    date: "Ve–IIIe siècle av. J.-C.",
    description: "Recueil de pensées et de conversations de Confucius",
    src: "https://cdn2.picryl.com/photo/2021/09/13/analects-from-dunhuang-ab9ee7-small.jpg",
    alt: "Manuscrit ancien des Entretiens de Confucius"
  },
  {
    id: 14,
    nom: "La République",
    date: "375 av. J.-C.",
    description: "Dialogue philosophique de Platon sur la justice et la société",
    src: "https://www.meisterdrucke.com/kunstwerke/1260px/Greek_Greek_-_The_Republic_by_Plato_%28428_BC-348_or_427_or_347_BC%29_incipit_%28beginning%29_Greek_ma_-_%28MeisterDrucke-1453845%29.jpg",
    alt: "Manuscrit grec de La République de Platon"
  },
  {
    id: 15,
    nom: "L'Énéide",
    date: "19 av. J.-C.",
    description: "Épopée latine racontant le voyage du héros Énée",
    src: "https://www.facsimiles.com/fileadmin/_processed_/wmimages/bucolicas-georgicas-y-eneida-opera-de-virgilio_006970_13-7ef21dba3b.jpg",
    alt: "Manuscrit illustré de L'Énéide"
  },
  {
    id: 16,
    nom: "Nouveau Testament",
    date: "Ier siècle",
    description: "Ensemble de textes fondateurs du christianisme",
    src: "https://www.ancientpages.com/wp-content/uploads/2015/09/oldestbiblelent.jpg",
    alt: "Manuscrit ancien du Nouveau Testament"
  },
  {
    id: 17,
    nom: "Coran",
    date: "VIIe siècle",
    description: "Texte sacré de l'islam",
    src: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/37/Birmingham_Quran_manuscript_full.jpg/3840px-Birmingham_Quran_manuscript_full.jpg",
    alt: "Manuscrit ancien du Coran"
  },
  {
    id: 18,
    nom: "Les Mille et Une Nuits",
    date: "Compilation sur plusieurs siècles",
    description: "Recueil de contes issus de différentes traditions",
    src: "https://expositions.bnf.fr/1001nuits/images/3/mil_097.jpg",
    alt: "Manuscrit ancien des Mille et Une Nuits"
  },
  {
    id: 19,
    nom: "Le Dit du Genji",
    date: "1000–1012",
    description: "Roman japonais racontant la vie du prince Genji",
    src: "https://artne.jp/uploads/pictures/10990/content_3237166097.JPG",
    alt: "Illustration ancienne du Dit du Genji"
  },
  {
    id: 20,
    nom: "La Divine Comédie",
    date: "1321",
    description: "Poème de Dante racontant son voyage à travers l'au-delà",
    src: null,
    alt: "Manuscrit illustré de La Divine Comédie"
  },
  {
    id: 21,
    nom: "Les Contes de Canterbury",
    date: "XIVe siècle",
    description: "Recueil de récits racontés par des pèlerins",
    src: "https://www.meisterdrucke.us/kunstwerke/1000px/English%20School%20-%20The%20Knight%20detail%20from%20The%20Canterbury%20Tales%20by%20Geoffrey%20Chau%20-%20%28MeisterDrucke-412964%29.jpg",
    alt: "Manuscrit enluminé des Contes de Canterbury"
  },
  {
    id: 22,
    nom: "L'Imitation de Jésus-Christ",
    date: "XVe siècle",
    description: "Texte religieux consacré à la vie spirituelle chrétienne",
    src: "https://www.textmanuscripts.com/images/tm/tm-0602/34585/image-thumb__34585__tm-inventoryDetailMedium/tm-602_f.33v-34.51345732.jpg",
    alt: "Manuscrit médiéval de L'Imitation de Jésus-Christ"
  },
  {
    id: 23,
    nom: "Bible de Gutenberg",
    date: "1454–1455",
    description: "L'un des premiers grands livres imprimés en Europe avec des caractères mobiles",
    src: "https://sothebys-md.brightspotcdn.com/dims4/default/b8e6c43/2147483647/strip/true/crop/1552x2000%2B0%2B0/resize/1024x1320%21/quality/90/?url=http%3A%2F%2Fsothebys-brightspot.s3.amazonaws.com%2Fmedia-desk%2Feb%2Fc6%2Ff32823f54d0d825af6436795a05c%2F099n10963-c9p5k-t1-02.jpg",
    alt: "Page imprimée de la Bible de Gutenberg"
  },
  {
    id: 24,
    nom: "Le Prince",
    date: "1532",
    description: "Traité politique de Nicolas Machiavel",
    src: null,
    alt: "Première édition du Prince de Machiavel"
  },
  {
    id: 25,
    nom: "La Pérégrination vers l'Ouest",
    date: "XVIe siècle",
    description: "Roman chinois racontant le voyage du roi des singes",
    src: null,
    alt: "Illustration ancienne de La Pérégrination vers l'Ouest"
  },
  {
    id: 26,
    nom: "Don Quichotte",
    date: "1605–1615",
    description: "Roman de Cervantès racontant les aventures d'un chevalier errant",
    src: "https://miro.medium.com/1%2ADWTUEufiHvDYWKyh1PaEEQ.jpeg",
    alt: "Page de titre de la première édition de Don Quichotte"
  },
  {
    id: 27,
    nom: "Robinson Crusoé",
    date: "1719",
    description: "Roman racontant la survie d'un homme sur une île déserte",
    src: "https://sothebys-md.brightspotcdn.com/8d/c3/0996abbd475cb77791bb84fce932/l19404-b89pf-1.jpg",
    alt: "Première édition de Robinson Crusoé"
  },
  {
    id: 28,
    nom: "Candide",
    date: "1759",
    description: "Conte philosophique de Voltaire",
    src: "https://www.christies.com/img/LotImages/2015/CKS/2015_CKS_10455_0182_000%28voltaire_candide_ou_loptimisme_traduit_de_lallemand_de_mr_le_docteur_r093627%29.jpg?mode=max",
    alt: "Page de titre de Candide de Voltaire"
  },
  {
    id: 29,
    nom: "Orgueil et Préjugés",
    date: "1813",
    description: "Roman de Jane Austen sur les relations sociales et amoureuses",
    src: "https://www.christies.com/img/LotImages/2021/NYR/2021_NYR_19151_0002_001%28pride_and_prejudice_jane_austen_1813102930%29.jpg?mode=max",
    alt: "Première édition d'Orgueil et Préjugés"
  },
  {
    id: 30,
    nom: "Frankenstein",
    date: "1818",
    description: "Roman de Mary Shelley racontant la création d'un être artificiel",
    src: "https://huntington.org/sites/default/files/uploads/2018/04/Frankenstein_2.jpg",
    alt: "Page de titre de la première édition de Frankenstein"
  },
  {
    id: 31,
    nom: "Les Amours de monsieur Vieux Bois",
    date: "1827 / 1837",
    description: "Bande dessinée créée par Rodolphe Töpffer",
    src: "https://www.oldbookillustrations.com/site/assets/high-res/c-1922/vieux-bois-encounter-1600.jpg",
    alt: "Planche de bande dessinée de monsieur Vieux Bois"
  },
  {
    id: 32,
    nom: "Tintin",
    date: "1929",
    description: "Bande dessinée d'Hergé mettant en scène un jeune reporter",
    src: "https://www.artcurial.com/item-images/FR/044/10497044_Vue.jpg?force_webp=false&w=1024",
    alt: "Couverture de Tintin au pays des Soviets"
  },
  {
    id: 33,
    nom: "Le Petit Prince",
    date: "1943",
    description: "Conte philosophique d'Antoine de Saint-Exupéry",
    src: "https://pictures.abebooks.com/inventory/32359342195.jpg",
    alt: "Couverture de la première édition du Petit Prince"
  },
  {
    id: 34,
    nom: "1984",
    date: "1949",
    description: "Roman dystopique de George Orwell sur une société totalitaire",
    src: "https://a.1stdibscdn.com/archivesE/upload/1121189/f_66526631487770525825/6652663_master.jpg",
    alt: "Couverture de la première édition de 1984"
  },
  {
    id: 35,
    nom: "Astro Boy",
    date: "1952",
    description: "Manga de science-fiction créé par Osamu Tezuka",
    src: "https://img.mandarake.co.jp/aucimg/0/5/8/0/0002680580.jpeg",
    alt: "Couverture d'un numéro du manga Astro Boy"
  },
  {
    id: 36,
    nom: "Astérix",
    date: "1959",
    description: "Bande dessinée créée par René Goscinny et Albert Uderzo",
    src: "https://www.bedetheque.com/media/Couvertures/Couv_194876.jpg",
    alt: "Couverture d'Astérix le Gaulois"
  },
  {
    id: 37,
    nom: "To Kill a Mockingbird",
    date: "1960",
    description: "Roman de Harper Lee abordant le racisme et l'injustice",
    src: "https://image.invaluable.com/housePhotos/swanngalleries/52/778852/H0132-L385446887_original.jpg",
    alt: "Couverture de la première édition de To Kill a Mockingbird"
  },
  {
    id: 38,
    nom: "In the Sunroom",
    date: "1970",
    description: "Œuvre à identifier",
    src: null,
    alt: "Couverture du livre In the Sunroom"
  },
  {
    id: 39,
    nom: "Le Cœur de Thomas",
    date: "1974",
    description: "Manga de Moto Hagio explorant les sentiments et les relations humaines",
    src: "https://i.ebayimg.com/images/g/XogAAOSw29Nh95E4/s-l1200.jpg",
    alt: "Couverture du manga Le Cœur de Thomas"
  },
  {
    id: 40,
    nom: "Kaze to Ki no Uta",
    date: "1976",
    description: "Manga de Keiko Takemiya se déroulant dans un pensionnat français",
    src: "https://www.meiji.ac.jp/manga/yonezawa_lib/exh_shoujomanga/images/2020_shoujo_05/2020_5_6/h.jpg",
    alt: "Couverture du manga Kaze to Ki no Uta"
  },
  {
    id: 41,
    nom: "Maus",
    date: "1980–1991",
    description: "Bande dessinée autobiographique d'Art Spiegelman",
    src: null,
    alt: "Couverture de Maus d'Art Spiegelman"
  },
  {
    id: 42,
    nom: "Akira",
    date: "1982–1990",
    description: "Manga de science-fiction de Katsuhiro Otomo",
    src: "https://1stprint.net/cdn/shop/files/IMG_1750.jpg?v=1728448593",
    alt: "Couverture du premier volume d'Akira"
  },
  {
    id: 43,
    nom: "One Piece",
    date: "1997–aujourd'hui",
    description: "Manga d'Eiichiro Oda racontant les aventures de Luffy et de son équipage",
    src: "https://i.ebayimg.com/images/g/9soAAeSwiuFpvSRy/s-l400.png",
    alt: "Couverture du premier volume de One Piece"
  },
  {
    id: 44,
    nom: "Speak",
    date: "1999",
    description: "Roman de Laurie Halse Anderson racontant l'histoire d'une adolescente qui peine à trouver sa voix",
    src: null,
    alt: "Couverture du roman Speak de Laurie Halse Anderson"
  },
  {
    id: 45,
    nom: "#SansTabou – Coming in, tome 2",
    date: "2022",
    description: "Roman de Samuel Champagne abordant le parcours d'un adolescent",
    src: "https://images.leslibraires.ca/books/9782897923815/front/9782897923815_large.jpg",
    alt: "Couverture du livre Coming in de la série #SansTabou"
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

};






useGSAP(() => {
  const livreAnimation = containerRef.current.querySelectorAll('.divLivre');
  const divLivreAnimation = containerRef.current.querySelector('#corpLitt');

  const timeline = gsap.timeline();



  for (const livre of livreAnimation) {
    timeline.to(livre,{
      duration:2,
      // backgroundColor : "blue",
      width: '200px',
    // x:"-5000px"
      top:"200px",
      repeat:1,
      yoyo:true,
      stagger:.1,


      scrollTrigger: {
        trigger: livre,
        horizontal: true,
        start: "left 100%",
        end: "right 0" ,
        markers:true,
        scrub: true
      }
    })
  }
  

  timeline.to(divLivreAnimation,{
    duration:2,
    gap: "300px",
    x:"-500px",
    repeat:1,
    yoyo:true
  })

}, [containerRef]);















// html
  return (
    <>
    <div ref={containerRef} id="corpLitt">
<div> 

        <p>Litterature</p>
      {/* élément pour ce déplacer entre les page */}
     <p><a href="litterature.html">voici le lien vers littérature</a> </p> 
     <p> <a href="motionArt.html">voici le lien vers motionArt</a></p>
     <p> <a href="index.html">voici le lien vers l'art</a> </p>   

     </div>





     <Livre
     description ="maner des raison comme petit déjeunere"
     id="patef"  nom="je suis un pigeon et jaime"  date="2020"
     src="src/Images/litterature/Écriture proto-cunéiforme.jpg"  alt="une chausure de maerde"
     />

      {tableauLivres}

      </div>
    </>
  )
}

