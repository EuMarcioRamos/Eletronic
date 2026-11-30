import { MenuItem } from "./menu-item.component";
import { MenuProps } from "@/app/types/geral";

export function Menu(props: MenuProps){


    return(
        <ul className="flex flex-col gap-2">
            {
                props.items.map((item) => (
                    <MenuItem
                        key={item.id}
                        text={item.text}
                        icon={item.icon} 
                        funcCategoria={props.funcCategoria}
                    />
                ))
                
            }
        </ul>  
    )
}