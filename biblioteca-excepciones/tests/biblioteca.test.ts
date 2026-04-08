import { Libro } from '../src/models/Libro';
import { Usuario } from '../src/models/Usuario';
import { BibliotecaService } from '../src/services/BibliotecaService';
import {
    ValidationError,
    ResourceNotFoundError,
    PrestamoLimiteExcedidoError,
    UsuarioMorosoError,
    LibroNoDisponibleError
} from '../src/errors/BibliotecaErrors';

describe('Validación de Libro', () => {
    it('debería validar correctamente un libro válido', () => {
        const libroValido = {
            id: 1,
            titulo: 'El Quijote',
            autor: 'Cervantes',
            isbn: '9788420412146',
            anioPublicacion: 1605
        };
        
        expect(() => Libro.validar(libroValido)).not.toThrow();
    });

    it('debería lanzar ValidationError si el título está vacío', () => {
        const libroInvalido = {
            id: 1,
            titulo: '',
            autor: 'Cervantes',
            isbn: '9788420412146'
        };
        
        expect(() => Libro.validar(libroInvalido)).toThrow(ValidationError);
    });

    it('debería lanzar ValidationError si el título tiene menos de 3 caracteres', () => {
        const libroInvalido = {
            id: 1,
            titulo: 'AB',
            autor: 'Cervantes',
            isbn: '9788420412146'
        };
        
        expect(() => Libro.validar(libroInvalido)).toThrow(ValidationError);
    });

    it('debería lanzar ValidationError si el autor está vacío', () => {
        const libroInvalido = {
            id: 1,
            titulo: 'El Quijote',
            autor: '',
            isbn: '9788420412146'
        };
        
        expect(() => Libro.validar(libroInvalido)).toThrow(ValidationError);
    });

    it('debería lanzar ValidationError si el ISBN es inválido', () => {
        const libroInvalido = {
            id: 1,
            titulo: 'El Quijote',
            autor: 'Cervantes',
            isbn: 'INVALID'
        };
        
        expect(() => Libro.validar(libroInvalido)).toThrow(ValidationError);
    });

    it('debería lanzar ValidationError si el año está fuera del rango', () => {
        const libroInvalido = {
            id: 1,
            titulo: 'El Quijote',
            autor: 'Cervantes',
            isbn: '9788420412146',
            anioPublicacion: 1300
        };
        
        expect(() => Libro.validar(libroInvalido)).toThrow(ValidationError);
    });
});

describe('Métodos de Libro', () => {
    let libro: Libro;

    beforeEach(() => {
        libro = new Libro(1, 'El Quijote', 'Cervantes', '9788420412146', true, 1605);
    });

    it('debería prestar un libro disponible', () => {
        expect(libro.disponible).toBe(true);
        libro.prestar();
        expect(libro.disponible).toBe(false);
    });

    it('debería lanzar LibroNoDisponibleError si intenta prestar un libro no disponible', () => {
        libro.disponible = false;
        expect(() => libro.prestar()).toThrow(LibroNoDisponibleError);
    });

    it('debería devolver un libro', () => {
        libro.disponible = false;
        libro.devolver();
        expect(libro.disponible).toBe(true);
    });
});

describe('Validación de Usuario', () => {
    it('debería validar correctamente un usuario válido', () => {
        const usuarioValido = {
            id: 1,
            nombre: 'Juan Pérez',
            email: 'juan@email.com'
        };
        
        expect(() => Usuario.validar(usuarioValido)).not.toThrow();
    });

    it('debería lanzar ValidationError si el nombre está vacío', () => {
        const usuarioInvalido = {
            id: 1,
            nombre: '',
            email: 'juan@email.com'
        };
        
        expect(() => Usuario.validar(usuarioInvalido)).toThrow(ValidationError);
    });

    it('debería lanzar ValidationError si el nombre tiene menos de 2 caracteres', () => {
        const usuarioInvalido = {
            id: 1,
            nombre: 'A',
            email: 'juan@email.com'
        };
        
        expect(() => Usuario.validar(usuarioInvalido)).toThrow(ValidationError);
    });

    it('debería lanzar ValidationError si el email es inválido', () => {
        const usuarioInvalido = {
            id: 1,
            nombre: 'Juan Pérez',
            email: 'email-invalido'
        };
        
        expect(() => Usuario.validar(usuarioInvalido)).toThrow(ValidationError);
    });
});

describe('Métodos de Usuario', () => {
    let usuario: Usuario;

    beforeEach(() => {
        usuario = new Usuario(1, 'Juan Pérez', 'juan@email.com');
    });

    it('debería registrar un préstamo', () => {
        usuario.registrarPrestamo(1);
        expect(usuario.prestamos).toContain(1);
        expect(usuario.obtenerPrestamoActivos()).toBe(1);
    });

    it('debería lanzar UsuarioMorosoError si el usuario es moroso', () => {
        usuario.moroso = true;
        usuario.deuda = 50;
        usuario.diasMora = 15;
        
        expect(() => usuario.verificarMorosidad()).toThrow(UsuarioMorosoError);
    });

    it('no debería lanzar error si el usuario no es moroso', () => {
        usuario.moroso = false;
        expect(() => usuario.verificarMorosidad()).not.toThrow();
    });
});

describe('BibliotecaService', () => {
    let biblioteca: BibliotecaService;
    let libro1: Libro;
    let libro2: Libro;
    let usuario1: Usuario;
    let usuario2: Usuario;

    beforeEach(() => {
        biblioteca = new BibliotecaService(false); // Desactiva simulación de errores para tests
        libro1 = new Libro(1, 'El Quijote', 'Cervantes', '9788420412146', true, 1605);
        libro2 = new Libro(2, 'Cien años de soledad', 'García Márquez', '9788437604947', true, 1967);
        usuario1 = new Usuario(1, 'Juan Pérez', 'juan@email.com');
        usuario2 = new Usuario(2, 'Ana García', 'ana@email.com');
    });

    it('debería agregar un libro correctamente', async () => {
        const resultado = await biblioteca.agregarLibro(libro1);
        expect(resultado.id).toBe(1);
        expect(resultado.titulo).toBe('El Quijote');
    });

    it('debería buscar un libro por ID', async () => {
        await biblioteca.agregarLibro(libro1);
        const resultado = await biblioteca.buscarLibro(1);
        expect(resultado.id).toBe(1);
    });

    it('debería lanzar ResourceNotFoundError si el libro no existe', async () => {
        await expect(biblioteca.buscarLibro(999)).rejects.toThrow(ResourceNotFoundError);
    });

    it('debería listar solo libros disponibles', async () => {
        await biblioteca.agregarLibro(libro1);
        await biblioteca.agregarLibro(libro2);
        
        libro2.disponible = false;
        
        const disponibles = await biblioteca.listarLibrosDisponibles();
        expect(disponibles).toHaveLength(1);
        expect(disponibles[0].id).toBe(1);
    });

    it('debería agregar un usuario', () => {
        biblioteca.agregarUsuario(usuario1);
        const usuario = biblioteca.obtenerUsuario(1);
        expect(usuario?.nombre).toBe('Juan Pérez');
    });

    it('debería realizar un préstamo válido', async () => {
        await biblioteca.agregarLibro(libro1);
        biblioteca.agregarUsuario(usuario1);
        
        const resultado = await biblioteca.realizarPrestamo(1, 1);
        
        expect(resultado.usuario.id).toBe(1);
        expect(resultado.libro.id).toBe(1);
        expect(resultado.prestamosActivos).toBe(1);
    });

    it('debería lanzar ResourceNotFoundError si el usuario no existe', async () => {
        await biblioteca.agregarLibro(libro1);
        
        await expect(biblioteca.realizarPrestamo(999, 1)).rejects.toThrow(ResourceNotFoundError);
    });

    it('debería lanzar LibroNoDisponibleError si el libro no está disponible', async () => {
        await biblioteca.agregarLibro(libro1);
        biblioteca.agregarUsuario(usuario1);
        biblioteca.agregarUsuario(usuario2);
        
        await biblioteca.realizarPrestamo(1, 1);
        
        await expect(biblioteca.realizarPrestamo(2, 1)).rejects.toThrow(LibroNoDisponibleError);
    });

    it('debería lanzar PrestamoLimiteExcedidoError cuando se excede el límite', async () => {
        const libro3 = new Libro(3, '1984', 'Orwell', '9780451524935', true, 1949);
        const libro4 = new Libro(4, 'El Principito', 'Saint-Exupéry', '9780156012195', true, 1943);
        
        await biblioteca.agregarLibro(libro1);
        await biblioteca.agregarLibro(libro2);
        await biblioteca.agregarLibro(libro3);
        await biblioteca.agregarLibro(libro4);
        biblioteca.agregarUsuario(usuario1);
        
        await biblioteca.realizarPrestamo(1, 1);
        await biblioteca.realizarPrestamo(1, 2);
        await biblioteca.realizarPrestamo(1, 3);
        
        await expect(biblioteca.realizarPrestamo(1, 4)).rejects.toThrow(PrestamoLimiteExcedidoError);
    });

    it('debería lanzar UsuarioMorosoError si el usuario es moroso', async () => {
        const usuarioMoroso = new Usuario(3, 'Luis Mora', 'luis@email.com', true, 50, 15);
        
        await biblioteca.agregarLibro(libro1);
        biblioteca.agregarUsuario(usuarioMoroso);
        
        await expect(biblioteca.realizarPrestamo(3, 1)).rejects.toThrow(UsuarioMorosoError);
    });

    it('debería devolver un libro prestado', async () => {
        await biblioteca.agregarLibro(libro1);
        biblioteca.agregarUsuario(usuario1);
        
        await biblioteca.realizarPrestamo(1, 1);
        expect(libro1.disponible).toBe(false);
        
        await biblioteca.devolverLibro(1, 1);
        expect(libro1.disponible).toBe(true);
    });

    it('debería obtener los préstamos activos de un usuario', async () => {
        await biblioteca.agregarLibro(libro1);
        await biblioteca.agregarLibro(libro2);
        biblioteca.agregarUsuario(usuario1);
        
        await biblioteca.realizarPrestamo(1, 1);
        await biblioteca.realizarPrestamo(1, 2);
        
        const prestamos = biblioteca.obtenerPrestamosUsuario(1);
        expect(prestamos).toHaveLength(2);
        expect(prestamos).toContain(1);
        expect(prestamos).toContain(2);
    });
});
