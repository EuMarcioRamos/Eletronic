import { Box } from "./box-item";
import { BoxListingProps } from "@/app/types/geral";

export function BoxListing(props: BoxListingProps){
    
    return(
        <ul className="grid grid-cols-6 gap-6">
            {
                props.products
                .filter((item:any) => item.categoria === props.categoria)
                .map((item:any) =>
                <Box
                    key={item.nome}
                    img={item.img}
                    nome={item.nome}
                    valor={item.valor}
                    descri={item.descri}
                    categoria={""}
                />)
                    
                
            }
        </ul>
    )
}