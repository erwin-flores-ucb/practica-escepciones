import { ValidationError, UsuarioMorosoError } from '../errors/BibliotecaErrors';

/**
 * Modelo que representa un usuario de la biblioteca
 */
export class Usuario {
    public prestamos: number[] = [];
    
    constructor(
        public id: number,
        public nombre: string,
        public email: string,
        public moroso: boolean = false,
        public deuda: number = 0,
        public diasMora: number = 0
    ) {}

    /**
     * Valida los datos de un usuario
     */
    static validar(data: Partial<Usuario>): void {
        const error = new ValidationError();
        
        // Validar nombre
        if (!data.nombre) {
            error.agregarError('nombre', 'El nombre es requerido');
        } else if (data.nombre.length < 2) {
            error.agregarError('nombre', 'El nombre debe tener al menos 2 caracteres');
        }
        
        // Validar email
        if (!data.email) {
            error.agregarError('email', 'El email es requerido');
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
            error.agregarError('email', 'Formato de email inválido');
        }
        
        if (error.errores.size > 0) {
            throw error;
        }
    }
    
    /**
     * Verifica si el usuario es moroso y lanza error si lo es
     */
    verificarMorosidad(): void {
        if (this.moroso) {
            throw new UsuarioMorosoError(this.deuda, this.diasMora);
        }
    }
    
    /**
     * Registra un préstamo para el usuario
     */
    registrarPrestamo(libroId: number): void {
        this.prestamos.push(libroId);
    }
    
    /**
     * Obtiene el número de préstamos activos
     */
    obtenerPrestamoActivos(): number {
        return this.prestamos.length;
    }
}
