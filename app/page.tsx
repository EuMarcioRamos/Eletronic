"use client"
import { useEffect, useState } from "react";
import { formType, productsType } from "./types/geral";
import Pagina from "./components/shared/pagina.component";
import { BoxListing } from "./components/box/box-listing";
import { ListingDestaque } from "./components/destaques/listing-destaques";
import { AddEdit } from "./components/modal/add-edit";

export default function Home() {
  const [listaProduto, setListaProduto] = useState<productsType>([])
  const [onCategoria, setOncategoria] = useState("Destaques")
  const [modalAberto, setModalAberto] = useState(false)
  const [produtoId, setProdutoId] = useState<number|null>(null)

  useEffect(() => {
  async function buscarProdutos(){
    const resposta = await fetch("/api/produtos")

    if(resposta.ok){
      setListaProduto(await resposta.json())
    }
  }

  buscarProdutos()
}, [])

  const ProdutoEditado = listaProduto.find((item) => item.id === produtoId)

  function abrirEditar(id:number){
    setProdutoId(id)
    setModalAberto(true)
  }

  async function excluir(id:number){
  if(confirm("Deseja excluir o item?")){
    const resposta = await fetch(`/api/produtos/${id}`, { method: "DELETE" })

    if(!resposta.ok){
      alert("Não foi possível excluir o produto.")
      return
    }

    setListaProduto((lista) => lista.filter((item) => item.id !== id))
  }
}

async function adicionar(novoProduto: formType){
  const resposta = await fetch("/api/produtos", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(novoProduto)
  })

  if(!resposta.ok){
    alert("Não foi possível adicionar o produto.")
    return
  }

  const produtoCriado = await resposta.json()
  setListaProduto((lista) => [...lista, produtoCriado])
}

async function editarProduto(produtoForm: formType){
  const resposta = await fetch(`/api/produtos/${produtoId}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(produtoForm)
  })

  if(!resposta.ok){
    alert("Não foi possível editar o produto.")
    return
  }

  const produtoEditado = await resposta.json()
  setListaProduto((lista) => lista.map((item) =>
    item.id === produtoEditado.id ? produtoEditado : item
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
