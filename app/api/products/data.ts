export interface Product{
 id: number,
 name: string,
 description: string,
 brand: string,
 images: string[],
 cover: string,
 price: number,
 currency: string,
 stock: number,
 sold: number,
 rating: number,
}

export type NewProduct = Omit<Product, "id">

/*export const products: Product[] = [
    {
        id: 2221,
        name:"Audífonos XYZ",
        description: "Cancelación de ruido activa",
        brand: "XYZ",
        images: [
            "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQJ6P43GzzyaV1TlYAhwstJWEYi1REZc5cznqmD60TcKw&s=10",
            "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTwOZkcs0hH9-BeTkBncmmZfttkWdn8L1cYpFgTGBkpwg&s=10"
        ],
        cover: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSmkyYKIrFM6uIJ2kWx5tNMQvzeumOE1-9J1Eil7ARKkbEH4INu_mjL5ZY&s=10",
        price: 600,
        currency: "MXN",
        stock: 10,
        sold: 0,
        rating: 4.8,
    },
    {
        id: 22232,
        name:"Bocina Portátil Pro",
        description: "Bluetooth 5.3 resistente al agua",
        brand: "lenovo",
        images: [
            "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQSZST4zJUE62KT87I7W_tRmmtVPeAeVJxLAptYMaHdLQ&s=10",
            "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR575oTjYlYI8P6ofNtQ8hAZFRpyvj-I59jnQa8B_4Xig&s"
        ],
        cover: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ3jGskZ85HVQacvlUlg4Zt_LEt--ZF56STer3rTwowrA&s=1",
        price: 899,
        currency: "MXN",
        stock: 11,
        sold: 0,
        rating: 4.5,
    }
];*/