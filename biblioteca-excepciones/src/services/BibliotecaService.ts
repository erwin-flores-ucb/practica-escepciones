import { Libro } from '../models/Libro';
import { Usuario } from '../models/Usuario';
import { 
    BibliotecaError, 
    ResourceNotFoundError, 
    DatabaseError,
    PrestamoLimiteExcedidoError,
    LibroNoDisponibleError
} from '../errors/BibliotecaErrors';

/**
 * Interfaz para la respuesta de un préstamo
 */
export interface ResultadoPrestamo {
    usuario: {
        id: number;
        nombre: string;
    };
    libro: {
        id: number;
        titulo: string;
    };
    fecha: Date;
    prestamosActivos: number;
}

/**
 * Servicio principal para la gestión de la biblioteca
 */
export class BibliotecaService {
    private libros: Map<number, Libro> = new Map();
    private usuarios: Map<number, Usuario> = new Map();
    private prestamosActivos: Map<number, number[]> = new Map(); // usuarioId -> libroIds
    private maxPrestamosPorUsuario = 3;
    private simularErrores: boolean = true; // Permite desactivar simulación en tests
    
    constructor(simularErrores: boolean = true) {
        this.simularErrores = simularErrores;
    }
    
    /**
     * Agrega un libro a la biblioteca
     */
    async agregarLibro(libro: Libro): Promise<Libro> {
        try {
            // Validar libro
            Libro.validar(libro);
            
            // Simular operación asíncrona
            await new Promise(resolve => setTimeout(resolve, 100));
            
            // Simular posible error de BD (10% de probabilidad)
            this.simularErrorDB();
            
            // Guardar libro
            this.libros.set(libro.id, libro);
            console.log(`✅ Libro agregado: "${libro.titulo}"`);
            return libro;
            
        } catch (error) {
            if (error instanceof BibliotecaError) {
                throw error;
            }
            throw new DatabaseError(
                `Error al agregar libro: ${error instanceof Error ? error.message : 'Error desconocido'}`,
                'INSERT INTO libros',
                error instanceof Error ? error : undefined
            );
        }
    }
    
    /**
     * Busca un libro por su ID
     */
    async buscarLibro(id: number): Promise<Libro> {
        await new Promise(resolve => setTimeout(resolve, 50));
        
        const libro = this.libros.get(id);
        if (!libro) {
            throw new ResourceNotFoundError('Libro', id);
        }
        return libro;
    }
    
    /**
     * Lista todos los libros disponibles
     */
    async listarLibrosDisponibles(): Promise<Libro[]> {
        return Array.from(this.libros.values()).filter(libro => libro.disponible);
    }
    
    /**
     * Lista todos los libros en la biblioteca
     */
    async listarTodosLosLibros(): Promise<Libro[]> {
        return Array.from(this.libros.values());
    }
    
    /**
     * Realiza un préstamo de un libro a un usuario
     */
    async realizarPrestamo(usuarioId: number, libroId: number): Promise<ResultadoPrestamo> {
        try {
            // Verificar existencia de usuario
            const usuario = this.usuarios.get(usuarioId);
            if (!usuario) {
                throw new ResourceNotFoundError('Usuario', usuarioId);
            }
            
            // Verificar existencia y disponibilidad de libro
            const libro = await this.buscarLibro(libroId);
            if (!libro.disponible) {
                throw new LibroNoDisponibleError(libro.titulo);
            }
            
            // Verificar límite de préstamos
            const prestamosActuales = this.prestamosActivos.get(usuarioId) || [];
            if (prestamosActuales.length >= this.maxPrestamosPorUsuario) {
                throw new PrestamoLimiteExcedidoError(
                    this.maxPrestamosPorUsuario,
                    prestamosActuales.length
                );
            }
            
            // Verificar morosidad
            usuario.verificarMorosidad();
            
            // Realizar préstamo
            libro.prestar();
            prestamosActuales.push(libroId);
            this.prestamosActivos.set(usuarioId, prestamosActuales);
            usuario.registrarPrestamo(libroId);
            
            console.log(`📚 Préstamo realizado: "${libro.titulo}" → ${usuario.nombre}`);
            
            return {
                usuario: { id: usuario.id, nombre: usuario.nombre },
                libro: { id: libro.id, titulo: libro.titulo },
                fecha: new Date(),
                prestamosActivos: prestamosActuales.length
            };
            
        } catch (error) {
            if (error instanceof BibliotecaError) {
                throw error;
            }
            throw new Error(`Error al realizar préstamo: ${error instanceof Error ? error.message : 'Error desconocido'}`);
        }
    }
    
    /**
     * Devuelve un libro prestado
     */
    async devolverLibro(usuarioId: number, libroId: number): Promise<void> {
        const prestamos = this.prestamosActivos.get(usuarioId);
        
        if (!prestamos || !prestamos.includes(libroId)) {
            throw new Error(`El usuario no tiene este libro en préstamo`);
        }
        
        const libro = await this.buscarLibro(libroId);
        libro.devolver();
        
        // Remover de préstamos activos
        const index = prestamos.indexOf(libroId);
        prestamos.splice(index, 1);
        
        if (prestamos.length === 0) {
            this.prestamosActivos.delete(usuarioId);
        } else {
            this.prestamosActivos.set(usuarioId, prestamos);
        }
        
        console.log(`🔄 Libro devuelto: "${libro.titulo}"`);
    }
    
    /**
     * Agrega un usuario a la biblioteca
     */
    agregarUsuario(usuario: Usuario): void {
        Usuario.validar(usuario);
        this.usuarios.set(usuario.id, usuario);
        this.prestamosActivos.set(usuario.id, []);
        console.log(`👤 Usuario agregado: ${usuario.nombre}`);
    }
    
    /**
     * Obtiene un usuario por ID
     */
    obtenerUsuario(id: number): Usuario | undefined {
        return this.usuarios.get(id);
    }
    
    /**
     * Obtiene todos los usuarios
     */
    obtenerTodosLosUsuarios(): Usuario[] {
        return Array.from(this.usuarios.values());
    }
    
    /**
     * Obtiene los préstamos activos de un usuario
     */
    obtenerPrestamosUsuario(usuarioId: number): number[] {
        return this.prestamosActivos.get(usuarioId) || [];
    }
    
    /**
     * Método auxiliar para simular error de BD (10% de probabilidad)
     */
    private simularErrorDB(): void {
        if (this.simularErrores && Math.random() < 0.1) {
            throw new DatabaseError(
                'Error simulado de base de datos',
                'INSERT/UPDATE',
                new Error('Connection timeout')
            );
        }
    }
}
