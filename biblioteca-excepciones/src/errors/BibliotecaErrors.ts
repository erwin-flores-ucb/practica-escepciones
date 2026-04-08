/**
 * Jerarquía de errores personalizados para el sistema de biblioteca
 */

/**
 * Clase base para todos los errores de la biblioteca
 */
export class BibliotecaError extends Error {
    constructor(
        message: string,
        public codigo: string,
        public nivel: 'error' | 'warning' | 'info' = 'error'
    ) {
        super(message);
        this.name = this.constructor.name;
        Object.setPrototypeOf(this, BibliotecaError.prototype);
    }
}

/**
 * Error de validación con múltiples errores acumulados
 */
export class ValidationError extends BibliotecaError {
    public errores: Map<string, string>;
    
    constructor() {
        super('Errores de validación', 'VALIDATION_ERROR', 'warning');
        this.errores = new Map();
        Object.setPrototypeOf(this, ValidationError.prototype);
    }
    
    agregarError(campo: string, mensaje: string): void {
        this.errores.set(campo, mensaje);
        this.message = `Errores de validación: ${this.errores.size} campo(s) inválido(s)`;
    }
    
    obtenerErrores(): { [key: string]: string } {
        const result: { [key: string]: string } = {};
        this.errores.forEach((valor, clave) => {
            result[clave] = valor;
        });
        return result;
    }
}

/**
 * Error cuando un recurso no es encontrado
 */
export class ResourceNotFoundError extends BibliotecaError {
    constructor(
        public resourceType: string,
        public resourceId: string | number
    ) {
        super(
            `${resourceType} con ID ${resourceId} no encontrado`,
            'NOT_FOUND',
            'warning'
        );
        Object.setPrototypeOf(this, ResourceNotFoundError.prototype);
    }
}

/**
 * Error cuando se viola una regla de negocio
 */
export class BusinessRuleError extends BibliotecaError {
    constructor(
        message: string,
        public ruleName: string
    ) {
        super(message, 'BUSINESS_RULE', 'warning');
        Object.setPrototypeOf(this, BusinessRuleError.prototype);
    }
}

/**
 * Error de base de datos
 */
export class DatabaseError extends BibliotecaError {
    constructor(
        message: string,
        public query?: string,
        public originalError?: Error
    ) {
        super(message, 'DATABASE_ERROR', 'error');
        Object.setPrototypeOf(this, DatabaseError.prototype);
    }
}

/**
 * Error cuando se excede el límite de préstamos
 */
export class PrestamoLimiteExcedidoError extends BusinessRuleError {
    constructor(
        public limite: number,
        public actual: number
    ) {
        super(
            `Límite de préstamos excedido. Máximo: ${limite}, Actual: ${actual}`,
            'MAX_PRESTAMOS'
        );
        Object.setPrototypeOf(this, PrestamoLimiteExcedidoError.prototype);
    }
}

/**
 * Error cuando un usuario es moroso
 */
export class UsuarioMorosoError extends BusinessRuleError {
    constructor(
        public deuda: number,
        public diasMora: number
    ) {
        super(
            `Usuario moroso. Deuda: $${deuda}, Días de mora: ${diasMora}`,
            'USUARIO_MOROSO'
        );
        Object.setPrototypeOf(this, UsuarioMorosoError.prototype);
    }
}

/**
 * Error cuando un libro no está disponible
 */
export class LibroNoDisponibleError extends BusinessRuleError {
    constructor(
        public libroTitulo: string
    ) {
        super(
            `El libro "${libroTitulo}" no está disponible`,
            'LIBRO_NO_DISPONIBLE'
        );
        Object.setPrototypeOf(this, LibroNoDisponibleError.prototype);
    }
}
