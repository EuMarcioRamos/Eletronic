import { EtiquetaProps } from "@/app/types/geral"

export function DefaltButton(props:EtiquetaProps){

    return(
        <button onClick={props.onClick} type={props.type} className={props.class}>{props.texto}</button>
    )
}