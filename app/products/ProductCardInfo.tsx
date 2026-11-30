"use client";
import type { Product } from "@/app/api/products/data";
import { Card } from "@heroui/react";
import { Button } from "@heroui/react";

interface Props {
    Product: Product; 
}

export function ProductCardInfo({ Product }: Props) {
    return (
    <Card className="w-full h-auto md:flex-row">
      <div className="flex flex-col">
        <div className="relative h-80 w-full shrink-0 overflow-hidden rounded-2xl sm:h-[400px] sm:w-[400px]">
          <img
            alt={Product.name}
            className="h-full w-full object-cover"
            src={Product.cover}
          />
        </div>
        
        {/* Galería de imágenes con protección */}
        <div className="mt-3 flex gap-2.5 flex-wrap">
          {Product.images[0] && (
            <img className="w-20 h-20 rounded-xl" src={Product.images[0]} alt={Product.name} />
          )}
          {Product.images[1] && (
            <img className="w-20 h-20 rounded-xl" src={Product.images[1]} alt={Product.name} />
          )}
          {Product.images[2] && (
            <img className="w-20 h-20 rounded-xl" src={Product.images[2]} alt={Product.name} />
          )}
          {Product.images[3] && (
            <img className="w-20 h-20 rounded-xl" src={Product.images[3]} alt={Product.name} />
          )}
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-4 p-4">
        <Card.Header className="flex flex-col items-start gap-2 p-0">
          <Card.Title className="text-3xl">{Product.name}</Card.Title>
          <p>⭐ {Product.rating} — {Product.sold} Unidades vendidas</p>
          <p className="text-green-500 text-xl font-semibold">${Product.price} {Product.currency}</p>
          <Card.Description>{Product.description}</Card.Description>
          <p className="text-sm mt-2">Stock disponible: {Product.stock}</p>
        </Card.Header>

        <Card.Footer className="gap-3 p-0 mt-4">
          <Button className="bg-blue-600 text-white hover:bg-blue-700">Comprar</Button>
          <Button className="border-2 border-gray-600 bg-transparent hover:bg-gray-100">Agregar al carrito</Button>
        </Card.Footer>
      </div>
    </Card>
    )
}