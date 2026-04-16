// 4. READ A BOOK

// con Type Script
// Crea una función isBookRead que reciba una lista de libros y un título y devuelva si se
// ha leído o no dicho libro.
// Un libro es un objeto con title como string y isRead como booleano. 
// En caso de no existir el libro devolver false
// TIP: Existe un método de Array.prototype que te ayudará a buscar según un patrón


interface Libro {
    title: string;
    isRead: boolean;
}

const books: Libro[] = [
    { title: "Cien años de soledad", isRead: true },
    { title: "Don Quijote de la Mancha", isRead: false },
    { title: "El Principito", isRead: true },
    { title: "La sombra del viento", isRead: false },
    { title: "Rayuela", isRead: true },
    { title: "El amor en los tiempos del cólera", isRead: false },
    { title: "Crónica de una muerte anunciada", isRead: true },
    { title: "Como agua para chocolate", isRead: false },
    { title: "El aleph", isRead: true },
    { title: "La casa de los espíritus", isRead: false }
];


const getBook = (libros: Libro[], titulo: string): Libro | undefined => {
    const book = libros.find(({ title }) => title === titulo);
    return book;
}

const isBookRead = (libros: Libro[], titulo: string): boolean => {
    const book = getBook(libros, titulo)
    return book ? book.isRead : false;
}

console.log(isBookRead(books, "El Principito")); // true
console.log(isBookRead(books, "Don Quijote de la Mancha")); // false
console.log(isBookRead(books, "Harry Potter")); //  false este libro no esta


