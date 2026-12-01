"use client";

import { Product } from "@/app/api/products/data";
import { useRouter } from "next/navigation";
import {
  Button,
  FieldError,
  Form,
  Input,
  Label,
  TextField,
} from "@heroui/react";
import { SyntheticEvent } from "react";

interface Props {
  Product?: Product;
}

export function ProductForm({ Product }: Props) {
  const router = useRouter();
  const esEdicion = !!Product?.id;

  async function handleSubmit(e: SyntheticEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const formValues = Object.fromEntries(formData);

    const datosProducto = {
      name: String(formValues.name),
      description: String(formValues.description),
      brand: String(formValues.brand),
      cover: String(formValues.cover),
      images: [],
      price: Number(formValues.price),
      currency: String(formValues.currency),
      stock: Number(formValues.stock),
      rating: Number(formValues.rating),
      sold: Product?.sold ?? 0,
    };

    try {
      if (esEdicion && Product) {
        // ✅ Usamos la RUTA API PUT que ya tienes lista
        const res = await fetch(`/api/products/${Product.id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(datosProducto)
        });

        if (!res.ok) {
          const error = await res.json();
          throw new Error(error.error || "Error al actualizar");
        }

        alert("Producto actualizado");
        router.push("/dashboard/products");
      } else {
        // ✅ Usamos la RUTA API POST que ya tienes lista
        const res = await fetch("/api/products", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(datosProducto)
        });

        if (!res.ok) {
          const error = await res.json();
          throw new Error(error.message || "Error al guardar");
        }

        alert("Producto guardado");
        router.push("/dashboard/products");
      }
    } catch (err) {
      console.error(err);
      alert(`Error: ${(err as Error).message}`);
    }
  }



  return (
    <div className="mt-10 ml-6">
      <div className="w-96">
        <Form onSubmit={handleSubmit} className="flex flex-col gap-6 w-full">

          <div>
            <Label>Nombre</Label>
            <TextField
              isRequired
              name="name"
              type="text"
              defaultValue={Product?.name ?? ""}
              validate={(value) => {
                if (value.length < 2) return "Ingresa el nombre del producto";
                return null;
              }}
            >
              <Input placeholder="Nombre" />
              <FieldError />
            </TextField>
          </div>

          <div>
            <Label>Descripción</Label>
            <TextField
              isRequired
              name="description"
              type="text"
              defaultValue={Product?.description ?? ""}
              validate={(value) => {
                if (value.length < 5) return "Ingresa la descripción del producto";
                return null;
              }}
            >
              <Input placeholder="Descripción" />
              <FieldError />
            </TextField>
          </div>

          <div>
            <Label>Marca</Label>
            <TextField
              isRequired
              name="brand"
              type="text"
              defaultValue={Product?.brand ?? ""}
              validate={(value) => {
                if (value.length < 2) return "Ingresa la marca del producto";
                return null;
              }}
            >
              <Input placeholder="Marca" />
              <FieldError />
            </TextField>
          </div>

          <div>
            <Label>Imagen</Label>
            <TextField
              isRequired
              name="cover"
              type="url"
              defaultValue={Product?.cover ?? ""}
              validate={(value) => {
                if (!value.startsWith("http")) return "Ingresa una URL válida de la imagen";
                return null;
              }}
            >
              <Input placeholder="https://..." />
              <FieldError />
            </TextField>
          </div>

          <div>
            <Label>Valoración</Label>
            <TextField
              isRequired
              name="rating"
              type="number"
              defaultValue={Product?.rating?.toString() ?? "0"}
              validate={(value) => {
                const num = parseFloat(value);
                if (isNaN(num) || num < 0 || num > 5) return "Valoración entre 0 y 5";
                return null;
              }}
            >
              <Input placeholder="0-5" />
              <FieldError />
            </TextField>
          </div>

          <div>
            <Label>Precio</Label>
            <TextField
              isRequired
              name="price"
              type="number"
              defaultValue={Product?.price?.toString() ?? "0"}
              validate={(value) => {
                const num = parseFloat(value);
                if (isNaN(num) || num <= 0) return "Precio válido";
                return null;
              }}
            >
              <Input placeholder="0.00" />
              <FieldError />
            </TextField>
          </div>

          <div>
            <Label>Divisa</Label>
            <TextField
              isRequired
              name="currency"
              type="text"
              defaultValue={Product?.currency ?? ""}
              validate={(value) => {
                if (value.length < 2) return "Ejemplo: MXN";
                return null;
              }}
            >
              <Input placeholder="MXN" />
              <FieldError />
            </TextField>
          </div>

          <div>
            <Label>Existencias</Label>
            <TextField
              isRequired
              name="stock"
              type="number"
              defaultValue={Product?.stock?.toString() ?? "0"}
              validate={(value) => {
                const num = parseInt(value);
                if (isNaN(num) || num < 0) return "Cantidad válida";
                return null;
              }}
            >
              <Input placeholder="0" />
              <FieldError />
            </TextField>
          </div>

          <div className="flex gap-3 pt-2">
            <Button type="submit">
              {esEdicion ? "Actualizar" : "Guardar"}
            </Button>
            <Button onPress={() => router.push("/dashboard/products")} className="bg-red-500 text-white">
              Cancelar
            </Button>
          </div>

        </Form>
      </div>
    </div>
  );
}