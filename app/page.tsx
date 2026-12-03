"use client"
import Pagina from "./components/shared/pagina.component";
import { Products } from "./data/itens-products-list";
import { useState } from "react";
import { BoxListing } from "./components/box/box-listing";
import { ListingDestaque } from "./components/destaques/listing-destaques";
import { AddEdit } from "./components/modal/add-edit";
import { formType } from "./types/geral";

export default function Home() {
  const [listaProduto, setListaProduto] = useState(Products)
  const [onCategoria, setOncategoria] = useState("Destaques")
  const [modalAberto, setModalAberto] = useState(false)
  const [produtoId, setProdutoId] = useState<number|null>(null)

  const ProdutoEditado = listaProduto.find((item) => item.id === produtoId)

  function excluir(id:number){
    if(confirm("Deseja excluir o item?")){
      setListaProduto(listaProduto.filter((item) => item.id !== id))
    }
  }

  function abrirEditar(id:number){
    setProdutoId(id)
    setModalAberto(true)
  }

  function adicionar(novaProduto: formType){
    setListaProduto([...listaProduto, {...novaProduto, id:Date.now()}])
  }

  function editarProduto(produtoForm: formType){
    setListaProduto(listaProduto.map((item) =>
      item.id === produtoId ? {...produtoForm, id: item.id} :item
    ))
  }

  function abrirModal(){
    setModalAberto(true)
  }

  function fecharModal(){
    setModalAberto(false)
    setProdutoId(null)
  }


  
      return(
  
              <Pagina 
                  titulo={onCategoria} 
                  subtitulo="Os melhores da atualidade"
                  funcCategoria = {setOncategoria}    
              >
                  {modalAberto && <AddEdit 
                                      funcAdicionar={produtoId === null ?
                                                     adicionar : editarProduto
                                                    } 
                                      funcFecharModal={fecharModal} 
                                      produtoInicial={ProdutoEditado}
                                  />}

                  {
                      onCategoria === "Destaques" ?
                      <ListingDestaque 
                          products={listaProduto} 
                          funcDeletar={excluir} 
                          funcEditar={abrirEditar}
                          />
                      :
                      <BoxListing 
                          products={listaProduto} 
                          categoria={onCategoria} 
                          funcDeletar={excluir} 
                          funcAbrirModal={abrirModal} 
                          funcEditar={abrirEditar} 
                      />
                  }
              </Pagina>
                  
             
          
      )
}
