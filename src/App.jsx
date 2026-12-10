
// page nicolae

import gsap from "gsap";
import { useEffect } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useState } from "react";

gsap.registerPlugin(ScrollTrigger);

function App() {
  
  // javascript va la


  function randomPositionY(elementNic) {
    elementNic.forEach((blockNic) => {
      const verticalPosition = Math.random() * 50 + 10 ;

      blockNic.style.top = verticalPosition + "%";
    })
  }

  useEffect(() => {
    randomPositionY(
      document.querySelectorAll(".elementDeNico")
    );
  },[]);


  useEffect(() => {
  const animation = gsap.context(() => {

    gsap.utils.toArray(".elementDeNico").forEach((element) => {
      gsap.from(element, {
        opacity: 0,
        y: -100,
        duration: 1,

        scrollTrigger: {
          trigger: element,
          scroller: ".containerNic",
          horizontal: true,
          start: "left 80%",
          toggleActions: "play none none none"
        }
      });
    });

  });

  return () => animation.revert();
}, []);


useEffect(() => {
  const animation = gsap.fromTo(
    ".instructionDeDebutdiv",
    { rotation: -5 },
    {
      rotation: 5,
      duration: 1,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut"
    }
  );

  return () => animation.kill();
}, []);


const [backgroundColor, setBackgroundColor] = useState("#6E7479");

function changeTheme(custom1) {
    setBackgroundColor(custom1);
}


  // html va la
  return (
    <>

    


<div className="containerNic" style={{ backgroundColor: backgroundColor }}>

  <div className="custom1">


<div className="instructionNic">
          <p className="textDramaNic">EMPREINTE</p>
          <p className="textMoinDramNic">bibliotheque d'art</p>
        </div>

        <div className="instructionDeDebutdiv">  <p className="instructionDeDebuttext">Glissez vers la gauche pour commencer</p> </div>
        


        <div className="elementDeNico" id="InfoDump">
          <p className="Infotext">L'art rupestre est une première forme d'expression artistique pour les humains. Ça reste impressionnant même de nos jours. La création de leurs œuvres nécessite beaucoup de compression de la 3D et de la mémorisation. </p>
        </div>



    <div className="elementDeNico" id="ArtRupestreEtPigments1"><img src="/Images/staticArt/ArtRupestreEtPigments/cats.png" alt="cats" /></div>

<div className="elementDeNico" id="ArtRupestreEtPigments2"><img src="/Images/staticArt/ArtRupestreEtPigments/taureau.png" alt="taureau" /></div>

<div className="elementDeNico" id="ArtRupestreEtPigments3"><img src="/Images/staticArt/ArtRupestreEtPigments/poisson.png" alt="poisson" /></div>




{/* Sculptures */}

 <div className="elementDeNico" id="InfoDump1">


          <p className="Infotext">La sculpture est l’art du début, d’un grand bloc, et de l’enlèvement de toute la matière, ne laissant que la vision de l’artiste. Sa complexité vient du fait que toutes les erreurs sont permanentes. L'artiste doit avoir la vision depuis le départ. </p>
        </div>


        <div className="elementDeNico" id="Sculptures1"><img src="Images/staticArt/squlputure/LargeSmallSculptier.png" alt="robust statuette" /></div>

        <div className="elementDeNico" id="Sculptures2"><img src="Images/staticArt/squlputure/oursPeutEtre.png" alt="ourse" /></div>

        <div className="elementDeNico" id="Sculptures3"><img src="Images/staticArt/squlputure/sphinx.png" alt="sphinx" /></div>







{/* Poteries */}

<div className="elementDeNico" id="InfoDump2">
          <p className="Infotext">La poterie est l’art de fabriquer des objets utiles et esthétiques à partir d’argile cuite. </p>
        </div>


        <div className="elementDeNico" id="Poteries1"><img src="Images/staticArt/poterie/potChinoi.png" alt="poterie chinoi" /></div>

        <div className="elementDeNico" id="Poteries2"><img src="Images/staticArt/poterie/PotGreack.png" alt="poterie grek" /></div>




{/* Architecture */}

<div className="elementDeNico" id="InfoDump3">
          <p className="Infotext">L’architecture est l’art de concevoir et de construire des bâtiments fonctionnels, en même temps que des décors pour les rendre beaux. </p>
        </div>

<div className="elementDeNico" id="Architecture1"><img src="Images/staticArt/arthitecture/pyramide.png" alt="piramide" /></div>

<div className="elementDeNico" id="Architecture2"><img src="Images/staticArt/arthitecture/greack.png" alt="batiment grek" /></div>

<div className="elementDeNico" id="Architecture3"><img src="Images/staticArt/arthitecture/AngkorWat.png" alt="Angkor Wat" /></div>





{/* Écriture */}

<div className="elementDeNico" id="InfoDump4">
          <p className="Infotext">L’écriture est une autre forme d’expression artistique. Appuyer sur l'image pour visiter la page d’écriture. </p>
        </div>

<div className="elementDeNico" id="Ecriture1"><a href="litterature"><img src="/Images/staticArt/ecriture/tablet.png" alt="tablet" /></a></div>



{/* Mosaïques */}

<div className="elementDeNico" id="InfoDump5">
          <p className="Infotext">L'art mosaïque est un collage de petite pièce uniforme qui donne naissance à une pièce d'art dans la composition des plus petites pièces duquel elle est faite.  </p>
        </div>
<div className="elementDeNico" id="Mosaiques1"><img src="Images/staticArt/mosaïque/mosaicRoi.png" alt="mosaic Roi" /></div>

<div className="elementDeNico" id="Mosaiques2"><img src="Images/staticArt/mosaïque/mosaicGuerre.png" alt="mosaic Guerre" /></div>




{/* Théâtre */}
<div className="elementDeNico" id="InfoDump6">
          <p className="Infotext">Le théâtre est un type d'art en mouvement. Si vous voulez en voir plus, appuyer sur l’image pour visiter la page d’art mobile.  </p>
        </div>

<div className="elementDeNico" id="Theatre1"><a href="motionArt"><img src="/Images/staticArt/theatre/theatreVieu.png" alt="theatre" /></a></div>

{/* jouet */}

<div className="jouetBackground">

    <p className="Infotext">Choisissez un thème :</p>

    <button onClick={() => changeTheme("#252525")}>Sombre</button>

    <button onClick={() => changeTheme("#172B3A")}>Océan</button>

    <button onClick={() => changeTheme("#35243D")}>Violet</button>

    <button onClick={() => changeTheme("#3B2920")}>Terre</button>

</div>

{/* Bijoux */}

<div className="elementDeNico" id="InfoDump7">
          <p className="Infotext">La création des bijoux est une expression d'art pour le créateur, mais aussi pour la personne qui le porte. Le porteur décore son corps avec de l’art et devient une pièce d’art.  </p>
        </div>
<div className="elementDeNico" id="Bijoux1"><img src="/Images/staticArt/bijoux/teteEgipt.png" alt="tete Egipt" /></div>


<div className="elementDeNico" id="Bijoux2"><img src="/Images/staticArt/bijoux/corone.png" alt="corone" /></div>





{/* Presse à imprimer */}

<div className="elementDeNico" id="InfoDump8">
          <p className="Infotext">L'art imprimer par près implique faire un modèle avec de la profondeur et le presser avec de l'encre pour créer une pièce d'art identique chaque fois.   </p>
        </div>

<div className="elementDeNico" id="PresseImprimer1"><img src="/Images/staticArt/imprimable/angeImprimerPress.png" alt="ange Imprimer Press" /></div>


{/* Photographie */}

<div className="elementDeNico" id="InfoDump9">
          <p className="Infotext">Photography is the art of capturing moments, emotions, and memories through images. It allows us to tell stories and express creativity through the lens of a camera. </p>
        </div>
<div className="elementDeNico" id="Photographie1"><img src="/Images/staticArt/photographie/fenetre.png" alt="fenetre" /></div>


<div className="elementDeNico" id="Photographie2"><img src="/Images/staticArt/photographie/rue.png" alt="rue" /></div>

  </div>

</div>
      

    </>
  )
}

export default App
