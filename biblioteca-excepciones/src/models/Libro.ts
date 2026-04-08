import { ValidationError, LibroNoDisponibleError } from '../errors/BibliotecaErrors';

/**
 * Modelo que representa un libro en la biblioteca
 */
export class Libro {
    constructor(
        public id: number,
        public titulo: string,
        public autor: string,
        public isbn: string,
        public disponible: boolean = true,
        public anioPublicacion?: number
    ) {}

    /**
     * Valida los datos de un libro
     */
    static validar(data: Partial<Libro>): void {
        const error = new ValidationError();
        
        // Validar título
        if (!data.titulo) {
            error.agregarError('titulo', 'El título es requerido');
        } else if (data.titulo.length < 3) {
            error.agregarError('titulo', 'El título debe tener al menos 3 caracteres');
        }
        
        // Validar autor
        if (!data.autor) {
            error.agregarError('autor', 'El autor es requerido');
        }
        
        // Validar ISBN
        if (!data.isbn) {
            error.agregarError('isbn', 'El ISBN es requerido');
        } else {
            const isbnLimpio = data.isbn.replace(/-/g, '');
            if (!/^\d{10}(\d{3})?$/.test(isbnLimpio)) {
                error.agregarError('isbn', 'ISBN inválido (debe ser 10 o 13 dígitos)');
            }
        }
        
        // Validar año
        if (data.anioPublicacion) {
            const anio = data.anioPublicacion;
            if (anio < 1400 || anio > 2025) {
                error.agregarError('anioPublicacion', 'Año debe estar entre 1400 y 2025');
            }
        }
        
        if (error.errores.size > 0) {
            throw error;
        }
    }
    
    /**
     * Marca el libro como prestado
     */
    prestar(): void {
        if (!this.disponible) {
            throw new LibroNoDisponibleError(this.titulo);
        }
        this.disponible = false;
    }
    
    /**
     * Marca el libro como disponible nuevamente
     */
    devolver(): void {
        this.disponible = true;
    }
}
