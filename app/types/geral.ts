import { LucideIcon } from "lucide-react"
import { ReactNode } from "react"

type productsType = {
    nome: string; 
    categoria: string; 
    valor: number; 
    descri: string; 
    destaque: boolean; 
    img: string; 
    }[]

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
}

export type BoxListingProps = {
    products: productsType
    categoria: string
}

export type itemBox = {
    nome: string,
    categoria: string,
    valor: number,
    descri: string,
    img: string
}