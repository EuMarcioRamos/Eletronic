import { LucideIcon } from "lucide-react"
import { ReactNode } from "react"

export type productsType = {
    id:number,
    nome: string; 
    categoria: string; 
    valor: number; 
    descri: string; 
    destaque: boolean; 
    img: string; 
    }[]

export type formType = {
    nome: string,
    categoria: string, 
    valor: number, 
    descri: string, 
    destaque: boolean, 
    img: string
}

export type BoxAddProps = {
    funcAbrirModal: () => void
}

export type AddEditProps = {
    funcAdicionar: (produto: formType) => void
    funcFecharModal: () => void
    produtoInicial?: formType
}

export type TituloProps = {
    titulo:string,
    subtitulo: string
}

export type MenuProps = {
    items: { text: string; id: number; icon: LucideIcon; }[],
    funcCategoria: (categoria: string) => void
}

export type PaginaProps = {
    titulo:string,
    subtitulo: string,
    funcCategoria: (categoria: string) => void,
    children: ReactNode
}

export type MenuItemProps = {
    text: string,
    icon: LucideIcon,
    funcCategoria: (categoria: string) => void
}

export type DestaquesProps = {
    products: productsType 
    funcDeletar: (id: number) => void
    funcEditar: (id:number) => void
}

export type BoxListingProps = {
    products: productsType
    categoria: string
    funcDeletar: (id: number) => void
    funcAbrirModal: () => void
    funcEditar: (id:number) => void
}

export type itemBox = {
    id: number,
    nome: string,
    categoria: string,
    valor: number,
    descri: string,
    img: string,
    funcDeletar: (id: number) => void
    funcEditar: (id:number) => void
}

export type EtiquetaProps = {
  texto: string
  type: "button" | "submit"
  class: string
  onClick?: () => void
}

