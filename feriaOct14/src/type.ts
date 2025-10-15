export type Category = "Ropa" | "Juguetes" | "Autos" | "Animales" | "Celulares" | "Muebles";

export type Schedule = {
    openTime: string; 
    closedTime: string;
}


export type Vendor = {
    id: string;
    name: string;
    lat: number;
    log: number;
    category: Category;
    schedule: Schedule;
}