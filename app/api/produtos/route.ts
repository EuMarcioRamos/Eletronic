import { NextResponse } from "next/server";
import prisma from "../../lib/prisma"

export async function GET(){
    try{
        const products = await prisma.products.findMany({
            orderBy: {
                id: "asc"
            }
        })

        return NextResponse.json(products)
        
    }catch(error){

        console.log("Erro ao buscar tarefas: ", error)

        return NextResponse.json(
            { error : "Não foi possível buscar as tarefas."},
            { status: 500 } 
        )
    }
}

export async function POST(request: Request){
    try{

        const body = await request.json()

        const produtos = await prisma.products.create({
            data: {
                nome: body.nome,
                categoria: body.categoria,
                valor: Number(body.valor),
                descri: body.descri,
                destaque: body.destaque,
                img: body.img
            }
        })

        return NextResponse.json(produtos, {status: 201})

    }catch(error){
        console.error("Erro ao criar tarefa:", error);

        return NextResponse.json(
            { error: "Não foi possível criar a tarefa." },
            { status: 500 }
        );

    }
}


