import { MenuItemProps } from "@/app/types/geral";


export function MenuItem(props: MenuItemProps){
    
    const Icon = props.icon

    return(
        <li>
            <button 
                onClick={() => props.funcCategoria(props.text)} 
                className="NaoSelecionado"
            >
                  <Icon size={20}/>
                  {props.text}
            </button>
        </li>
           
    ) 
    

    
}