import { BibliotecaService } from './services/BibliotecaService';
import { Libro } from './models/Libro';
import { Usuario } from './models/Usuario';
import { 
    BibliotecaError, 
    ValidationError, 
    ResourceNotFoundError,
    BusinessRuleError,
    PrestamoLimiteExcedidoError,
    UsuarioMorosoError,
    DatabaseError,
    LibroNoDisponibleError
} from './errors/BibliotecaErrors';

/**
 * Type guards para validar tipo de errores
 */
function esValidationError(error: unknown): error is ValidationError {
    return error instanceof ValidationError;
}

function esResourceNotFoundError(error: unknown): error is ResourceNotFoundError {
    return error instanceof ResourceNotFoundError;
}

function esBusinessRuleError(error: unknown): error is BusinessRuleError {
    return error instanceof BusinessRuleError;
}

function esDatabaseError(error: unknown): error is DatabaseError {
    return error instanceof DatabaseError;
}

/**
 * Maneja diferentes tipos de errores y retorna un mensaje descriptivo
 */
function manejarError(error: unknown): string {
    if (esValidationError(error)) {
        let mensaje = `❌ Error de validación:\n`;
        error.errores.forEach((msg, campo) => {
            mensaje += `   • ${campo}: ${msg}\n`;
        });
        return mensaje;
    }
    
    if (esResourceNotFoundError(error)) {
        return `❌ Recurso no encontrado: ${error.message}`;
    }
    
    if (esBusinessRuleError(error)) {
        if (error instanceof PrestamoLimiteExcedidoError) {
            return `❌ Límite excedido: ${error.message}`;
        }
        if (error instanceof UsuarioMorosoError) {
            return `❌ Usuario moroso: ${error.message}`;
        }
        if (error instanceof LibroNoDisponibleError) {
            return `❌ Libro no disponible: ${error.message}`;
        }
        return `❌ Regla de negocio violada: ${error.message}`;
    }
    
    if (esDatabaseError(error)) {
        return `❌ Error de base de datos: ${error.message}${error.query ? `\n   Consulta: ${error.query}` : ''}`;
    }
    
    if (error instanceof Error) {
        return `❌ Error: ${error.message}`;
    }
    
    return `❌ Error desconocido: ${String(error)}`;
}

/**
 * Función principal que ejecuta la demostración del sistema
 */
async function ejecutarDemo() {
    const biblioteca = new BibliotecaService();
    let recursosLimpios = true;
    
    try {
        // 1. Agregar libros de ejemplo
        console.log('\n=== AGREGANDO LIBROS ===');
        
        const libro1 = new Libro(1, 'El Quijote', 'Miguel de Cervantes', '9788420412146', true, 1605);
        const libro2 = new Libro(2, 'Cien años de soledad', 'Gabriel García Márquez', '9788437604947', true, 1967);
        const libro3 = new Libro(3, '1984', 'George Orwell', '9780451524935', true, 1949);
        const libro4 = new Libro(4, 'El Principito', 'Antoine de Saint-Exupéry', '9780156012195', true, 1943);
        
        await biblioteca.agregarLibro(libro1);
        await biblioteca.agregarLibro(libro2);
        await biblioteca.agregarLibro(libro3);
        await biblioteca.agregarLibro(libro4);
        
        // 2. Agregar usuarios
        console.log('\n=== AGREGANDO USUARIOS ===');
        
        const usuario1 = new Usuario(1, 'Ana García', 'ana@email.com');
        const usuario2 = new Usuario(2, 'Juan Pérez', 'juan@email.com');
        const usuario3 = new Usuario(3, 'Luis Mora', 'luis@email.com', true, 50.00, 15);
        
        biblioteca.agregarUsuario(usuario1);
        biblioteca.agregarUsuario(usuario2);
        biblioteca.agregarUsuario(usuario3);
        
        // 3. Listar libros disponibles
        console.log('\n=== LIBROS DISPONIBLES ===');
        const disponibles = await biblioteca.listarLibrosDisponibles();
        disponibles.forEach(libro => {
            console.log(`   📖 ${libro.titulo} - ${libro.autor}`);
        });
        
        // 4. Realizar préstamos exitosos
        console.log('\n=== REALIZANDO PRÉSTAMOS EXITOSOS ===');
        
        let resultado = await biblioteca.realizarPrestamo(1, 1);
        console.log(`   ✅ Préstamo exitoso: ${resultado.libro.titulo}`);
        
        resultado = await biblioteca.realizarPrestamo(1, 2);
        console.log(`   ✅ Préstamo exitoso: ${resultado.libro.titulo}`);
        
        resultado = await biblioteca.realizarPrestamo(2, 3);
        console.log(`   ✅ Préstamo exitoso: ${resultado.libro.titulo}`);
        
        // 5. Intentar préstamo que viole límite
        console.log('\n=== PROBANDO LÍMITE DE PRÉSTAMOS ===');
        try {
            await biblioteca.realizarPrestamo(1, 4);
        } catch (error) {
            console.log(manejarError(error));
        }
        
        // 6. Intentar préstamo con usuario moroso
        console.log('\n=== PROBANDO USUARIO MOROSO ===');
        try {
            await biblioteca.realizarPrestamo(3, 4);
        } catch (error) {
            console.log(manejarError(error));
        }
        
        // 7. Intentar préstamo de libro no disponible
        console.log('\n=== PROBANDO LIBRO NO DISPONIBLE ===');
        try {
            await biblioteca.realizarPrestamo(2, 1);
        } catch (error) {
            console.log(manejarError(error));
        }
        
        // 8. Devolver libro
        console.log('\n=== DEVOLVIENDO LIBRO ===');
        await biblioteca.devolverLibro(1, 1);
        console.log('   ✅ Devolución completada');
        
        // 9. Mostrar estado final
        console.log('\n=== ESTADO FINAL ===');
        const finalDisponibles = await biblioteca.listarLibrosDisponibles();
        console.log(`   Libros disponibles: ${finalDisponibles.length}`);
        finalDisponibles.forEach(libro => {
            console.log(`   📖 ${libro.titulo} - ${libro.disponible ? 'Disponible' : 'Prestado'}`);
        });
        
        // 10. Mostrar estado de usuarios
        console.log('\n=== ESTADO DE USUARIOS ===');
        const usuarios = biblioteca.obtenerTodosLosUsuarios();
        usuarios.forEach(usuario => {
            const prestamoActivos = biblioteca.obtenerPrestamosUsuario(usuario.id);
            console.log(`   👤 ${usuario.nombre} - ${prestamoActivos.length} préstamo(s) activo(s)`);
        });
        
    } catch (error) {
        console.log('\n❌ Error no manejado en nivel superior:');
        console.log(manejarError(error));
        recursosLimpios = false;
        
    } finally {
        console.log('\n=== LIMPIEZA FINAL ===');
        if (recursosLimpios) {
            console.log('✅ Todos los recursos fueron liberados correctamente');
        } else {
            console.log('⚠️ Se detectaron errores, verificando estado del sistema...');
        }
        console.log('📊 Sistema finalizado');
    }
}

// Ejecutar la demostración
ejecutarDemo().catch(error => {
    console.error('Error fatal en la aplicación:');
    console.error(manejarError(error));
    process.exit(1);
});
