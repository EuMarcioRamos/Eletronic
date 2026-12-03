import { Box } from "../box/box-item";
import { DestaquesProps } from "@/app/types/geral";

export function ListingDestaque(props: DestaquesProps){
    
    return(
        <ul className="grid grid-cols-6 gap-6">
            {
                props.products
                .filter((item) => item.destaque)
                .map((item) =>
                <Box
                    key={item.id}
                    id={item.id}
                    img={item.img}
                    nome={item.nome}
                    valor={item.valor}
                    descri={item.descri}
                    funcDeletar={props.funcDeletar}
                    funcEditar={props.funcEditar}
                    categoria={""}
                />)        
            }
        </ul>
    )
}