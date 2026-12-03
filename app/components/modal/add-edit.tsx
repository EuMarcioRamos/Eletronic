import { useState } from "react";
import { DefaltButton } from "../button/defalt-button";
import { AddEditProps } from "@/app/types/geral";

export function AddEdit(props: AddEditProps){

    const [produto, setProduto] = useState(props.produtoInicial ?? {
        nome: "",
        categoria: "Celular", 
        valor: 0, 
        descri: "", 
        destaque: false, 
        img: ""

    })

    return(
        <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-10">
            <form className="bg-gray-400 w-1/4 ml- rounded-2xl flex  flex-col gap-7 pl-2"
                onSubmit={(e) => {e.preventDefault()
                        props.funcAdicionar(produto)
                        props.funcFecharModal()                                  
                    }
                }

            >
                <div >
                    <div className="text-3xl text-white">- Nome</div>
                    <input required className="inputBuscar"
                        value ={produto.nome} 
                        onChange={(e) => setProduto({...produto, nome: e.target.value})}
                    />
                </div>
                <div>
                    <div className="text-3xl text-white">- Categoria</div>
                    <select  className="bg-white rounded-2xl"
                    value ={produto.categoria}   
                    onChange={(e) => setProduto({...produto, categoria: e.target.value})}
                    > 
                        <option value="Celular">Celular</option>
                        <option value="Notebook">Notebook</option>
                        <option value="Fone de ouvido">Fone de ouvido</option>
                    </select>
                </div>
                <div>
                    <div className="text-3xl text-white">- Valor</div>
                    <input required min={25}  type="number" className="inputBuscar"
                        value ={produto.valor}
                        onChange={(e) => setProduto({...produto, valor: Number(e.target.value)})} 
                    />
                </div>
                <div>
                    <div className="text-3xl text-white">- Descrição</div>
                    <textarea required className="bg-white rounded-2xl"
                            value ={produto.descri}    
                            onChange={(e) => setProduto({...produto, descri: e.target.value})}
                    />
                </div>
                <div className="flex gap-3">
                    <div className="text-3xl text-white">- Destaque</div>
                    <input   type="checkbox" className="w-5"
                        checked ={produto.destaque}    
                        onChange={(e) => setProduto({...produto, destaque: e.target.checked})}
                    />
                </div>
                <div>
                    <div className="text-3xl text-white">- Imagem</div>
                    <input required className="inputBuscar"
                        value ={produto.img} 
                        onChange={(e) => setProduto({...produto, img: e.target.value})}
                    
                    />
                </div>
                <div className="mb-2">
                    <DefaltButton  
                        type="button" 
                        texto="Cancelar" 
                        class="buttonCancel"
                        onClick={() =>{
                            props.funcFecharModal()
                        }}
                    />
                    <DefaltButton 
                        type="submit" texto="Salvar" class="buttonSave"
                    />
                </div>
                
            </form>
        </div>
    )
}