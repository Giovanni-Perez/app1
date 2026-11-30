"use client";
import Link from "next/link";
import { Card } from "@heroui/react";
import type { Product } from "@/app/api/products/data";

interface Props {
    Product: Product; 
}

// ✅ Cambiamos ProductSearch → ProductQueryCard
export function ProductQueryCard({ Product }: Props) {
    return (
      <Link href={`/products/${Product.id}`} className="block">
        <Card className="w-[400px] h-[600px] gap-2 hover:shadow-lg transition">
          <img
            alt={Product.name}
            className="pointer-events-none aspect-square w-full max-w-[380px] rounded-2xl object-cover select-none mb-3"
            loading="lazy"
            src={Product.cover}
          />
          <Card.Header className="flex flex-col items-start">
            <Card.Title className="text-2xl mb-3">{Product.name}</Card.Title>
            <p className="text-green-500 mb-2">${Product.price} {Product.currency}</p>
            <Card.Description className="text-sm">{Product.description}</Card.Description>
          </Card.Header>
          <Card.Footer className="flex flex-col gap-2 mt-auto">
            <span className="text-sm">⭐ {Product.rating}</span>
            <span className="text-sm">{Product.sold} Unidades vendidas</span>
            
            <button className="w-full bg-blue-600 text-white py-2 rounded-lg mt-2">
              Ver detalles →
            </button>
          </Card.Footer>
        </Card>
      </Link>
    )
}