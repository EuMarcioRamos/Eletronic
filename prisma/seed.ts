import "dotenv/config"
import prisma from "@/app/lib/prisma"
import { Products } from "@/app/data/itens-products-list"

async function main() {
  await prisma.products.deleteMany()
  await prisma.products.createMany({
    data: Products.map(({ id, ...resto }) => resto),
  })
}

main()
  .catch((erro) => {
    console.error(erro)
    process.exitCode = 1
  })
  .finally(() => prisma.$disconnect())