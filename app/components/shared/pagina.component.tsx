import { items } from "@/app/data/menu-item-list";
import { Menu } from "./menu.component";
import { Titulo } from "./titulo.component";
import { PaginaProps } from "@/app/types/geral";
import Link from "next/link";

export default function Pagina(props: PaginaProps ){
    return(
        <div className="bg-gray-100 min-h-screen w-full ">
            <header className="topo">
                <div className="text-blue-800">Eletronic</div>
                <input placeholder="Buscar produto" className="inputBuscar w-1/2"/>
                <div  className="flex flex-row gap-3">
                    <Link href="/" className="p-2">Log in</Link>
                    <Link href="/" className="singUp">Sing up</Link>
                </div>
            </header>
            <div className="flex items-start gap-3">
                <aside className="bg-white w-5/30 p-6 rounded-xl">
                    <h1 className="text-xl font-semibold mb-2">Categorias</h1>
                    <Menu items={items} funcCategoria={props.funcCategoria}/>
                </aside>
                <main className="w-35/30 p-6 rounded-xl ">
                    <Titulo
                        titulo={props.titulo}
                        subtitulo={props.subtitulo}
                    />
                    {props.children}

                </main>
            </div>
        </div>
    )
}