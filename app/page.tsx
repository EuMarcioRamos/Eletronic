"use client"
import Pagina from "./components/shared/pagina.component";
import { Products } from "./data/itens-products-list";
import { useState } from "react";
import { BoxListing } from "./components/box/box-listing";
import { ListingDestaque } from "./components/destaques/listing-destaques";

export default function Home() {
  const [onCategoria, setOncategoria] = useState("Destaques")
  
      return(
  
              <Pagina 
                  titulo={onCategoria} 
                  subtitulo="Os melhores da atualidade"
                  funcCategoria = {setOncategoria}    
              >
                  {
                      onCategoria === "Destaques" ?
                      <ListingDestaque products={Products}/>
                      :
                      <BoxListing products={Products} categoria={onCategoria} />
                  }
              </Pagina>
                  
             
          
      )
}
