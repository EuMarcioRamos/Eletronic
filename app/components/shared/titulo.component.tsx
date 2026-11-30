import { TituloProps } from "@/app/types/geral"

export function Titulo(props: TituloProps){
    return (
        <div>
            <h1 className="text-3xl font-bold">{props.titulo}</h1>
            <h2>{props.subtitulo}</h2>
        </div>
    )
}