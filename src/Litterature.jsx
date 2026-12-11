
import Livre from "./components/livre";
import gsap from "gsap";
import { useGSAP } from '@gsap/react';
import { useRef } from "react";
import { ScrollTrigger } from 'gsap/all'; 

//Thamyka
gsap.registerPlugin(useGSAP, ScrollTrigger);

 
 export default function Litterature() {

  const containerRef = useRef();


// Liste créée par ChatGPT

//Crée une liste avec des données spécifiques à chaque livre
const livres = [
  {
    id: 0,
    nom: "Jetons de comptabilité mésopotamiens",
    date: "8500–3500 av. J.-C.",
    description: "Petits objets d'argile utilisés pour compter et enregistrer des biens comme les animaux, les céréales et les produits échangés. Ils permettaient de garder une trace des transactions avant l'apparition de l'écriture.",
    src: "public/Images/litterature/jetons.jpg",
    alt: "Anciens jetons de comptabilité en argile"
  },
  {
    id: 1,
    nom: "Écriture proto-cunéiforme",
    date: "3400–3200 av. J.-C.",
    description: "Première forme d'écriture développée en Mésopotamie, principalement pour enregistrer des marchandises et des quantités. Les signes étaient imprimés sur des tablettes d'argile à l'aide d'un instrument.",
    src: "https://upload.wikimedia.org/wikipedia/commons/6/6c/Clay_tablet._A_five-day_ration_list._Each_line_of_cunieform_text_mentions_rations_for_one_day._The_sign_for_%22day%22_and_the_numbers_1-5_are_easily_identifiable._Probably_from_Jemdet-Nasr%2C_Iraq._Circa_3000_BCE.jpg",
    alt: "Tablette d'argile avec des inscriptions anciennes"
  },
  {
    id: 2,
    nom: "Hiéroglyphes égyptiens",
    date: "3250–3200 av. J.-C.",
    description: "Système d'écriture égyptien composé de signes représentant des objets, des êtres vivants, des sons et des idées. Ils étaient gravés ou peints sur les temples, les tombeaux et les monuments.",
    src: "https://tlctv.blob.core.windows.net/upload/files/696a4362-730b-4f72-ac67-42de5b0abaad.jpg",
    alt: "Hiéroglyphes gravés sur une paroi de pierre"
  },
  {
    id: 3,
    nom: "Écriture de la vallée de l'Indus",
    date: "2600–1900 av. J.-C.",
    description: "Ensemble de symboles retrouvés sur des sceaux, des poteries et des objets anciens. Cette écriture n'a toujours pas été déchiffrée avec certitude par les chercheurs.",
    src:"public/Images/litterature/Écriture de la vallée de l'Indus.jpg" ,
    alt: "Sceau ancien portant des symboles de la vallée de l'Indus"
  },
  {
    id: 4,
    nom: "Textes des pyramides",
    date: "2350 av. J.-C.",
    description: "Textes religieux gravés sur les murs de certaines pyramides égyptiennes. Ils contiennent des prières et des formules destinées à guider et protéger les pharaons dans l'au-delà.",
    src: "public/Images/litterature/Textes des pyramides.jpg",
    alt: "Textes anciens gravés sur les murs d'une pyramide"
  },
  {
    id: 5,
    nom: "Épopée de Gilgamesh",
    date: "2100 av. J.-C.",
    description: "Récit ancien racontant les aventures de Gilgamesh, roi d'Uruk, et de son compagnon Enkidu. L'histoire aborde l'amitié, la mort et la recherche de l'immortalité.",
    src: "https://afisha.london/wp-content/uploads/2022/09/Glinyanaya-tablichka-fragment-Eposa-o-Gilgameshe-The-Trustees-of-the-British-Museum-1.jpg",
    alt: "Fragment de tablette d'argile de l'Épopée de Gilgamesh"
  },
  {
    id: 6,
    nom: "Code de Hammurabi",
    date: "1754 av. J.-C.",
    description: "Recueil de lois babyloniennes gravées sur une grande stèle de pierre. Il présente des règles concernant la famille, le commerce, les dettes et les sanctions.",
    src: "https://media.routard.com/image/90/3/pt67567.1276903.w740.jpg",
    alt: "Stèle du Code de Hammurabi"
  },
  {
    id: 7,
    nom: "Livre des morts égyptien",
    date: "1550 av. J.-C.",
    description: "Recueil de prières et de textes funéraires destinés à accompagner les défunts dans leur voyage vers l'au-delà. Les papyrus contenaient souvent des illustrations représentant des scènes religieuses.",
    src: "https://www.meisterdrucke.fr/kunstwerke/1260px/Egyptian_Egyptian_-_Egyptian_antiquite_the_weighing_of_souls_%28psychostasis%29_Papyrus_of_a_Book_of_the_-_%28MeisterDrucke-1067321%29.jpg",
    alt: "Papyrus illustré du Livre des morts égyptien"
  },
  {
    id: 8,
    nom: "Inscriptions sur os oraculaires",
    date: "1200 av. J.-C.",
    description: "Inscriptions chinoises gravées sur des os d'animaux et des carapaces de tortues. Elles étaient utilisées pour la divination et permettaient de poser des questions sur l'avenir.",
    src: "https://historytoknow.com/wp-content/uploads/2019/04/main-qimg-a7f85da0fe25c4b54133f5b643180823-1.jpg",
    alt: "Os oraculaire portant des inscriptions chinoises"
  },
  {
    id: 9,
    nom: "Alphabet phénicien",
    date: "1050 av. J.-C.",
    description: "Alphabet ancien utilisé par les Phéniciens, un peuple de navigateurs et de commerçants. Son système de signes a influencé plusieurs alphabets, notamment le grec et le latin.",
    src: "public/Images/litterature/Alphabet phénicien.jpg",
    alt: "Inscription ancienne en alphabet phénicien"
  },
  {
    id: 10,
    nom: "L'Iliade et L'Odyssée",
    date: "VIIIe siècle av. J.-C.",
    description: "Deux grandes épopées attribuées à Homère. L'Iliade raconte la guerre de Troie, tandis que L'Odyssée suit le long voyage d'Ulysse pour retrouver son foyer.",
    src: "https://apps.lib.umich.edu/online-exhibits/files/fullsize/c9418a155ee27e1c105eb708838bf3ed.jpg",
    alt: "Manuscrit ancien de l'Iliade"
  },
  {
    id: 11,
    nom: "Bible hébraïque",
    date: "Composition sur plusieurs siècles",
    description: "Ensemble de textes religieux et historiques comprenant des récits, des lois, des poèmes et des enseignements. Elle constitue un texte fondamental de la tradition juive.",
    src: "https://www.loc.gov/exhibits/scrolls/images/hosea-b.jpg",
    alt: "Fragment ancien d'un manuscrit biblique"
  },
  {
    id: 12,
    nom: "Ramayana",
    date: "Ier millénaire av. J.-C.",
    description: "Grande épopée indienne racontant le voyage du prince Rama pour retrouver son épouse Sita. Le récit aborde notamment le courage, la fidélité, le devoir et la justice.",
    src: "https://www.christies.com/img/LotImages/2018/CKS/2018_CKS_15504_0076_000%28an_important_illustrated_manuscript_of_the_ramayana_of_tulsi_das_signe%29.jpg",
    alt: "Manuscrit illustré du Ramayana"
  },
  {
    id: 13,
    nom: "Les Entretiens de Confucius",
    date: "Ve–IIIe siècle av. J.-C.",
    description: "Recueil de pensées et de conversations attribuées à Confucius et à ses disciples. Les textes abordent l'éducation, le respect, la morale et les relations entre les individus.",
    src: "https://cdn2.picryl.com/photo/2021/09/13/analects-from-dunhuang-ab9ee7-small.jpg",
    alt: "Manuscrit ancien des Entretiens de Confucius"
  },
  {
    id: 14,
    nom: "La République",
    date: "375 av. J.-C.",
    description: "Dialogue philosophique de Platon dans lequel Socrate réfléchit à la justice et à l'organisation idéale de la société. L'ouvrage aborde aussi l'éducation, le pouvoir et la connaissance.",
    src: "https://www.meisterdrucke.com/kunstwerke/1260px/Greek_Greek_-_The_Republic_by_Plato_%28428_BC-348_or_427_or_347_BC%29_incipit_%28beginning%29_Greek_ma_-_%28MeisterDrucke-1453845%29.jpg",
    alt: "Manuscrit grec de La République de Platon"
  },
  {
    id: 15,
    nom: "L'Énéide",
    date: "19 av. J.-C.",
    description: "Épopée latine de Virgile racontant le voyage du héros Énée après la chute de Troie. Son parcours est marqué par de nombreuses épreuves et par la recherche d'une nouvelle terre.",
    src: "https://www.facsimiles.com/fileadmin/_processed_/wmimages/bucolicas-georgicas-y-eneida-opera-de-virgilio_006970_13-7ef21dba3b.jpg",
    alt: "Manuscrit illustré de L'Énéide"
  },
  {
    id: 16,
    nom: "Nouveau Testament",
    date: "Ier siècle",
    description: "Ensemble de textes fondateurs du christianisme racontant la vie de Jésus, ses enseignements et les débuts des premières communautés chrétiennes. Il comprend notamment les quatre Évangiles.",
    src: "public/Images/litterature/Nouveau Testament.jpg",
    alt: "Manuscrit ancien du Nouveau Testament"
  },
  {
    id: 17,
    nom: "Coran",
    date: "VIIe siècle",
    description: "Texte sacré de l'islam composé de sourates et de versets en langue arabe. Il rassemble les révélations transmises au prophète Mahomet et présente des enseignements religieux et moraux.",
    src: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/37/Birmingham_Quran_manuscript_full.jpg/3840px-Birmingham_Quran_manuscript_full.jpg",
    alt: "Manuscrit ancien du Coran"
  },
  {
    id: 18,
    nom: "Les Mille et Une Nuits",
    date: "Compilation sur plusieurs siècles",
    description: "Recueil de contes issus de différentes traditions du Moyen-Orient et d'Asie. L'histoire principale suit Shéhérazade, qui raconte chaque nuit un nouveau récit pour sauver sa vie.",
    src: "public/Images/litterature/Les Mille et Une Nuits.jpg",
    alt: "Manuscrit ancien des Mille et Une Nuits"
  },
  {
    id: 19,
    nom: "Le Dit du Genji",
    date: "1000–1012",
    description: "Roman japonais attribué à Murasaki Shikibu, racontant la vie du prince Genji à la cour impériale. L'œuvre explore les relations amoureuses, les émotions et la société de l'époque.",
    src: "https://artne.jp/uploads/pictures/10990/content_3237166097.JPG",
    alt: "Illustration ancienne du Dit du Genji"
  },
  {
    id: 20,
    nom: "La Divine Comédie",
    date: "1321",
    description: "Poème de Dante Alighieri racontant son voyage imaginaire à travers l'Enfer, le Purgatoire et le Paradis. L'œuvre explore la justice, la religion et le destin de l'humanité.",
    src: "public/Images/litterature/La Divine Comédie.jpg",
    alt: "Manuscrit illustré de La Divine Comédie"
  },
  {
    id: 21,
    nom: "Les Contes de Canterbury",
    date: "XIVe siècle",
    description: "Recueil de récits de Geoffrey Chaucer racontés par un groupe de pèlerins en route vers Canterbury. Les histoires présentent différents personnages et milieux sociaux de l'époque médiévale.",
    src: "https://www.meisterdrucke.us/kunstwerke/1000px/English%20School%20-%20The%20Knight%20detail%20from%20The%20Canterbury%20Tales%20by%20Geoffrey%20Chau%20-%20%28MeisterDrucke-412964%29.jpg",
    alt: "Manuscrit enluminé des Contes de Canterbury"
  },
  {
    id: 22,
    nom: "L'Imitation de Jésus-Christ",
    date: "XVe siècle",
    description: "Texte religieux consacré à la vie spirituelle chrétienne et à l'exemple de Jésus. Il encourage l'humilité, la simplicité, la prière et le développement de la foi personnelle.",
    src: "https://www.textmanuscripts.com/images/tm/tm-0602/34585/image-thumb__34585__tm-inventoryDetailMedium/tm-602_f.33v-34.51345732.jpg",
    alt: "Manuscrit médiéval de L'Imitation de Jésus-Christ"
  },
  {
    id: 23,
    nom: "Bible de Gutenberg",
    date: "1454–1455",
    description: "L'un des premiers grands livres imprimés en Europe grâce aux caractères mobiles. Cette innovation a transformé la production des livres et facilité la diffusion des connaissances.",
    src: "https://sothebys-md.brightspotcdn.com/dims4/default/b8e6c43/2147483647/strip/true/crop/1552x2000%2B0%2B0/resize/1024x1320%21/quality/90/?url=http%3A%2F%2Fsothebys-brightspot.s3.amazonaws.com%2Fmedia-desk%2Feb%2Fc6%2Ff32823f54d0d825af6436795a05c%2F099n10963-c9p5k-t1-02.jpg",
    alt: "Page imprimée de la Bible de Gutenberg"
  },
  {
    id: 24,
    nom: "Le Prince",
    date: "1532",
    description: "Traité politique de Nicolas Machiavel qui examine les moyens d'obtenir et de conserver le pouvoir. L'auteur analyse les stratégies des dirigeants et les relations entre politique et morale.",
    src: "public/Images/litterature/Le Prince.jpg",
    alt: "Première édition du Prince de Machiavel"
  },
  {
    id: 25,
    nom: "La Pérégrination vers l'Ouest",
    date: "XVIe siècle",
    description: "Roman chinois racontant le voyage du moine Xuanzang vers l'Inde, accompagné du célèbre roi des singes Sun Wukong. Le récit mélange aventures fantastiques, humour et spiritualité.",
    src: "public/Images/litterature/La Pérégrination vers l'Ouest.jpg",
    alt: "Illustration ancienne de La Pérégrination vers l'Ouest"
  },
  {
    id: 26,
    nom: "Don Quichotte",
    date: "1605–1615",
    description: "Roman de Cervantès racontant les aventures d'un homme qui se prend pour un chevalier errant. Accompagné de Sancho Panza, il confond souvent ses illusions avec la réalité.",
    src: "https://miro.medium.com/1%2ADWTUEufiHvDYWKyh1PaEEQ.jpeg",
    alt: "Page de titre de la première édition de Don Quichotte"
  },
  {
    id: 27,
    nom: "Robinson Crusoé",
    date: "1719",
    description: "Roman racontant la survie de Robinson Crusoé après un naufrage sur une île déserte. Il doit apprendre à construire un abri, trouver de la nourriture et vivre seul.",
    src: "https://sothebys-md.brightspotcdn.com/8d/c3/0996abbd475cb77791bb84fce932/l19404-b89pf-1.jpg",
    alt: "Première édition de Robinson Crusoé"
  },
  {
    id: 28,
    nom: "Candide",
    date: "1759",
    description: "Conte philosophique de Voltaire suivant un jeune homme confronté à de nombreuses catastrophes et injustices. À travers l'humour et la satire, l'auteur critique l'optimisme aveugle et la société.",
    src: "https://www.christies.com/img/LotImages/2015/CKS/2015_CKS_10455_0182_000%28voltaire_candide_ou_loptimisme_traduit_de_lallemand_de_mr_le_docteur_r093627%29.jpg?mode=max",
    alt: "Page de titre de Candide de Voltaire"
  },
  {
    id: 29,
    nom: "Orgueil et Préjugés",
    date: "1813",
    description: "Roman de Jane Austen racontant les relations entre les sœurs Bennet et leur entourage. Elizabeth Bennet et Darcy doivent dépasser leurs préjugés pour apprendre à mieux se connaître.",
    src: "https://www.christies.com/img/LotImages/2021/NYR/2021_NYR_19151_0002_001%28pride_and_prejudice_jane_austen_1813102930%29.jpg?mode=max",
    alt: "Première édition d'Orgueil et Préjugés"
  },
  {
    id: 30,
    nom: "Frankenstein",
    date: "1818",
    description: "Roman de Mary Shelley racontant l'histoire de Victor Frankenstein, un scientifique qui réussit à créer un être vivant. L'œuvre explore la solitude, le rejet et les conséquences de ses ambitions.",
    src: "https://huntington.org/sites/default/files/uploads/2018/04/Frankenstein_2.jpg",
    alt: "Page de titre de la première édition de Frankenstein"
  },
  {
    id: 31,
    nom: "Les Amours de monsieur Vieux Bois",
    date: "1827 / 1837",
    description: "Bande dessinée créée par Rodolphe Töpffer, racontant les aventures sentimentales et les mésaventures de monsieur Vieux Bois. Elle utilise des images successives accompagnées de légendes pour raconter son histoire.",
    src: "https://www.oldbookillustrations.com/site/assets/high-res/c-1922/vieux-bois-encounter-1600.jpg",
    alt: "Planche de bande dessinée de monsieur Vieux Bois"
  },
  {
    id: 32,
    nom: "Tintin",
    date: "1929",
    description: "Bande dessinée d'Hergé mettant en scène un jeune reporter et son chien Milou. Ensemble, ils voyagent à travers le monde, découvrent des mystères et vivent de nombreuses aventures.",
    src: "https://www.artcurial.com/item-images/FR/044/10497044_Vue.jpg?force_webp=false&w=1024",
    alt: "Couverture de Tintin au pays des Soviets"
  },
  {
    id: 33,
    nom: "Le Petit Prince",
    date: "1943",
    description: "Conte philosophique d'Antoine de Saint-Exupéry racontant la rencontre entre un aviateur et un jeune prince venu d'une autre planète. L'œuvre aborde l'amitié, l'amour et la responsabilité.",
    src: "https://pictures.abebooks.com/inventory/32359342195.jpg",
    alt: "Couverture de la première édition du Petit Prince"
  },
  {
    id: 34,
    nom: "1984",
    date: "1949",
    description: "Roman dystopique de George Orwell décrivant une société totalitaire où les citoyens sont constamment surveillés. L'histoire critique la manipulation de l'information, la propagande et la perte de liberté.",
    src: "https://a.1stdibscdn.com/archivesE/upload/1121189/f_66526631487770525825/6652663_master.jpg",
    alt: "Couverture de la première édition de 1984"
  },
  {
    id: 35,
    nom: "Astro Boy",
    date: "1952",
    description: "Manga de science-fiction créé par Osamu Tezuka, mettant en scène un jeune robot doté d'émotions humaines et de pouvoirs extraordinaires. Ses aventures abordent la technologie et l'identité. ",
    src: "https://img.mandarake.co.jp/aucimg/0/5/8/0/0002680580.jpeg",
    alt: "Couverture d'un numéro du manga Astro Boy"
  },
  {
    id: 36,
    nom: "Astérix",
    date: "1959",
    description: "Bande dessinée créée par René Goscinny et Albert Uderzo, racontant les aventures d'un village gaulois résistant aux Romains. L'humour, les jeux de mots et les références historiques sont au cœur de la série.",
    src: "https://www.bedetheque.com/media/Couvertures/Couv_194876.jpg",
    alt: "Couverture d'Astérix le Gaulois"
  },
  {
    id: 37,
    nom: "To Kill a Mockingbird",
    date: "1960",
    description: "Roman de Harper Lee raconté à travers le regard de Scout, une jeune fille vivant dans le sud des États-Unis. L'histoire aborde le racisme, les préjugés et l'injustice à travers un procès.",
    src: "https://image.invaluable.com/housePhotos/swanngalleries/52/778852/H0132-L385446887_original.jpg",
    alt: "Couverture de la première édition de To Kill a Mockingbird"
  },
  {
    id: 38,
    nom: "In the Sunroom",
    date: "1970",
    description: "Œuvre dont le titre et les informations bibliographiques restent à confirmer. Son résumé devra être précisé lorsque l'auteur et l'édition exacte auront été identifiés.",
    src: "public/Images/litterature/In the Sunroom (Sanrūmu nite).jpg",
    alt: "Couverture du livre In the Sunroom"
  },
  {
    id: 39,
    nom: "Le Cœur de Thomas",
    date: "1974",
    description: "Manga de Moto Hagio se déroulant dans un pensionnat pour garçons. L'histoire explore les sentiments, les relations complexes, la solitude et les difficultés émotionnelles des personnages.",
    src: "https://i.ebayimg.com/images/g/XogAAOSw29Nh95E4/s-l1200.jpg",
    alt: "Couverture du manga Le Cœur de Thomas"
  },
  {
    id: 40,
    nom: "Kaze to Ki no Uta",
    date: "1976",
    description: "Manga de Keiko Takemiya se déroulant dans un pensionnat français. Il raconte les relations entre deux jeunes élèves et aborde l'amour, la solitude, les différences sociales et les émotions.",
    src: "https://www.meiji.ac.jp/manga/yonezawa_lib/exh_shoujomanga/images/2020_shoujo_05/2020_5_6/h.jpg",
    alt: "Couverture du manga Kaze to Ki no Uta"
  },
  {
    id: 41,
    nom: "Maus",
    date: "1980–1991",
    description: "Bande dessinée autobiographique d'Art Spiegelman racontant l'expérience de son père pendant la Shoah. L'œuvre aborde la mémoire, les traumatismes, la famille et la transmission de l'histoire.",
    src: "public/Images/litterature/Maus.jpg",
    alt: "Couverture de Maus d'Art Spiegelman"
  },
  {
    id: 42,
    nom: "Akira",
    date: "1982–1990",
    description: "Manga de science-fiction de Katsuhiro Otomo se déroulant dans une ville futuriste appelée Neo-Tokyo. L'histoire suit des adolescents confrontés à des expériences secrètes, à la violence et à des pouvoirs psychiques.",
    src: "https://1stprint.net/cdn/shop/files/IMG_1750.jpg?v=1728448593",
    alt: "Couverture du premier volume d'Akira"
  },
  {
    id: 43,
    nom: "One Piece",
    date: "1997–aujourd'hui",
    description: "Manga d'Eiichiro Oda racontant les aventures de Monkey D. Luffy et de son équipage à la recherche du trésor légendaire One Piece. L'histoire aborde l'amitié, la liberté et les rêves.",
    src: "https://i.ebayimg.com/images/g/9soAAeSwiuFpvSRy/s-l400.png",
    alt: "Couverture du premier volume de One Piece"
  },
  {
    id: 44,
    nom: "Speak",
    date: "1999",
    description: "Roman de Laurie Halse Anderson racontant l'histoire de Melinda, une adolescente qui s'isole après un événement traumatisant. Le récit aborde le silence, l'isolement, le traumatisme et la reconstruction.",
    src: "public/Images/litterature/Speak.jpg",
    alt: "Couverture du roman Speak de Laurie Halse Anderson"
  },
  {
    id: 45,
    nom: "#SansTabou – Coming in, tome 2",
    date: "2022",
    description: "Roman de Samuel Champagne appartenant à la série québécoise #SansTabou. Cette collection destinée aux adolescents aborde des réalités personnelles et sociales liées à leur quotidien.",
    src: "https://images.leslibraires.ca/books/9782897923815/front/9782897923815_large.jpg",
    alt: "Couverture du livre Coming in de la série #SansTabou"
  }
]; 

//Thamyka

let tableauLivres = [];

// Crée un livre avec les données qui lui sont associées, puis ajoute-les dans un tableau
for (let i=0; i < livres.length; i++){
  const livre = 
       <Livre
     src={livres[i].src}  alt={livres[i].alt}
     id={livres[i].id}  nom={livres[i].nom}  date={livres[i].date}
     description ={livres[i].description}
     />   

     tableauLivres.push(livre)

};


// animation qui fait descendre les livres, puis les fait remonter
useGSAP(() => {
  const livreAnimation = containerRef.current.querySelectorAll('.divLivre');

  const timeline = gsap.timeline();

  for (const livre of livreAnimation) {
    timeline.to(livre,{
      duration:2,
      width: '21.875em',
      top:"10em",
      repeat:1,
      yoyo:true,
      stagger:.1,

      scrollTrigger: {
        trigger: livre,
        horizontal: true,
        start: "left 100%",
        end: "right 0" ,
        scrub: true
      }
    })
  }
  

}, [containerRef]);


// html
  return (
    <>
    <div ref={containerRef} id="corpLitt">
     <section id="descriptionPageLivre">
      {/* Description du début */}
      <h1>Bienvenue dans la bibliothèque du temps</h1>
      <div>
      <p>Vous pourrez trouver ici les écrits les plus importants à travers les siècles</p>
      <p>Faites défiler vers la droite pour les découvrir</p>
      <p>Si vous voulez découvrir nos pages sur <a href="motionArt.html">le MotionArt </a>ou aller sur la page de <a href="index.html">l'art statique</a>, cliquez sur les liens</p>
      </div>
     </section>

       {/* les livres */}
      {tableauLivres}

     </div>
    </>
  )
}

