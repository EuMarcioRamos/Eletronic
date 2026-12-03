-- CreateTable
CREATE TABLE "Products" (
    "id" SERIAL NOT NULL,
    "nome" TEXT NOT NULL,
    "categoria" TEXT NOT NULL,
    "valor" DOUBLE PRECISION NOT NULL,
    "descri" TEXT NOT NULL,
    "destaque" BOOLEAN NOT NULL DEFAULT false,
    "img" TEXT NOT NULL,

    CONSTRAINT "Products_pkey" PRIMARY KEY ("id")
);
