
// page nicolae

import { useEffect } from "react";

function App() {
  
  // javascript va la


  function randomPositionY(elementNic) {
    elementNic.forEach((blockNic) => {
      const verticalPosition = Math.random() * 80 + 10 ;

      blockNic.style.top = verticalPosition + "%";
    })
  }

  useEffect(() => {
    randomPositionY(
      document.querySelectorAll(".elementDeNico")
    )
  })



  // html va la
  return (
    <>

      <div className="containerNic">

        <div className="elementDeNico" id="ArtRupestreEtPigments1"></div>
        <div className="elementDeNico" id="ArtRupestreEtPigments2"></div>
        <div className="elementDeNico" id="ArtRupestreEtPigments3"></div>















      </div>

    


     
    </>
  )
}

export default App
