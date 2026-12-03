import { NextResponse } from "next/server";
import prisma from "../../../lib/prisma"

type RouteContext = {
    params: Promise<{id: string}>;
}

export async function PATCH(
    request: Request,
    {params}: RouteContext
){
    try{

        const { id } = await params
        const body = await request.json()

        
        const todo = await prisma.products.update({
            where: {
                id: Number(id),
            },
            data: {
                nome: body.nome,
                categoria: body.categoria,
                valor: Number(body.valor),
                descri: body.descri,
                destaque: body.destaque,
                img: body.img
            }
        })

        return NextResponse.json(todo)

    }catch(error){
        console.log("Erro ao atualizar produto: ", error)

        return NextResponse.json(
            {error: "Não foi possível atualizar a produtp"},
            {status: 500}
        )
    }
}


export async function DELETE(
    request: Request,
    {params} : RouteContext
){

    try{

        const {id} = await params

        await prisma.products.delete({
            where: {
                id: Number(id)
            }
        })

        return new NextResponse(null, {status: 204})

    }catch(error){
        console.log("Erro ao excluir tarefa: ", error)

        return NextResponse.json(
            {error: "Não foi possível excluir o produto."},
            {status: 500}
        )
    }
}
