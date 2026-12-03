import { itemBox } from "@/app/types/geral";
import Link from "next/link";
import { ButtonBuy } from "./button-buy";
import { ButtonCart } from "./button-cart";
import { Trash } from "lucide-react";
import { PenLine } from "lucide-react";



export function Box(props:itemBox){
    return(
        <Link className="bg-white rounded-2xl p-3 relative"
              href={""}
        >
            <button className="bg-gray-700 p-1 cursor-pointer rounded-2xl absolute right-8.5 top-0.5"
                    onClick={(e) =>{
                        (e).preventDefault()
                        props.funcEditar(props.id)
                        }
                    }
            >
                <PenLine size={20} color="white" />
            </button>
            <button 
                className="bg-red-700 p-1 cursor-pointer rounded-2xl absolute right-1 top-0.5"
                onClick={(e) => 
                    {
                        e.preventDefault()
                        props.funcDeletar(props.id)
                        
                    }}
                >
                    <Trash size={20} color="white" />
            </button> 
            <li className="">
                <div className=" h-38 mb-3 ">
                    <img className="w-full h-full object-contain" src={props.img} />
                </div>
                <div className="font-semibold">{props.nome}</div>
                <div>{props.valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}</div>
                <div className="mb-3">{props.descri}</div>
                <div className="flex gap-1">
                    <ButtonBuy/>
                    <ButtonCart/>
                </div>
                
            </li>
        </Link>
        
    )
}