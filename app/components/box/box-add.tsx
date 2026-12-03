import { BoxAddProps } from "@/app/types/geral";
import { Plus } from "lucide-react";




export function AddItem(props: BoxAddProps){
    return(
        <li className="bg-white flex justify-center rounded-2xl">
            <button onClick={() => {  props.funcAbrirModal()}}
            className="cursor-pointer"
            >
                    <div className="p-3 gap-3 flex flex-col items-center ">
                        <div className="bg-orange-400 w-25 rounded-full">
                            <Plus className="flex" size={100} color="white"/>
                        </div>   
                        <div className="bg-orange-400 text-white text p-1.5 rounded-2xl text-xl font-semibold ">
                            Adiconar Produto
                        </div>
                    </div>
            </button>
        </li> 
    )
}