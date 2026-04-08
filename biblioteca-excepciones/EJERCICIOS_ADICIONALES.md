# 🎓 Ejercicios Adicionales Opcionales

Estos ejercicios son para estudiantes que quieran profundizar en los conceptos de manejo de excepciones y mejorar su puntuación.

---

## Ejercicio 1: Patrón Result (15 puntos)

### Objetivo

Implementar el patrón `Result<T, E>` como alternativa a lanzar excepciones.

### Descripción

Actualmente, los métodos lanzan excepciones. El patrón Result retorna un objeto que contiene:
- ✅ El resultado si fue exitoso
- ❌ El error si falló

Esto es más funcional y seguro.

### Tarea

1. Crea un archivo `src/types/Result.ts`:

```typescript
export type Result<T, E = Error> = Success<T> | Failure<E>;

export class Success<T> {
    constructor(public value: T) {}
    
    isSuccess(): boolean {
        return true;
    }
    
    getOrThrow(): T {
        return this.value;
    }
}

export class Failure<E> {
    constructor(public error: E) {}
    
    isSuccess(): boolean {
        return false;
    }
    
    getOrThrow(): never {
        throw this.error;
    }
}
```

2. Modifica el método `buscarLibro` en `BibliotecaService`:

```typescript
async buscarLibro(id: number): Promise<Result<Libro>> {
    await new Promise(resolve => setTimeout(resolve, 50));
    
    const libro = this.libros.get(id);
    if (!libro) {
        return new Failure(new ResourceNotFoundError('Libro', id));
    }
    return new Success(libro);
}
```

3. Actualiza el código que usa `buscarLibro`:

```typescript
// Antes
const libro = await biblioteca.buscarLibro(1);
libro.prestar();

// Después
const resultado = await biblioteca.buscarLibro(1);
if (resultado.isSuccess()) {
    resultado.value.prestar();
} else {
    console.log(manejarError(resultado.error));
}
```

4. Escribe pruebas para el patrón Result

### Evaluación

- ✅ Result implementado correctamente (5 pts)
- ✅ buscarLibro retorna Result (5 pts)
- ✅ Métodos que usan buscarLibro funcionan (3 pts)
- ✅ Tests para Result (2 pts)

---

## Ejercicio 2: Sistema de Logging (15 puntos)

### Objetivo

Implementar un logger que registre todos los errores y operaciones importantes.

### Descripción

Un sistema de logging debe:
- 📝 Grabar erros con timestamp
- 🎯 Incluir nivel de severidad
- 📍 Registrar contexto
- 💾 Guardar en archivo (opcional)

### Tarea

1. Crea `src/services/Logger.ts`:

```typescript
export interface LogEntry {
    timestamp: Date;
    nivel: 'error' | 'warning' | 'info';
    mensaje: string;
    contexto?: Record<string, unknown>;
    error?: Error;
}

export class Logger {
    private logs: LogEntry[] = [];
    
    logError(mensaje: string, error: Error, contexto?: Record<string, unknown>): void {
        this.logs.push({
            timestamp: new Date(),
            nivel: 'error',
            mensaje,
            contexto,
            error
        });
        console.error(`[ERROR] ${mensaje}`, error);
    }
    
    logWarning(mensaje: string, contexto?: Record<string, unknown>): void {
        this.logs.push({
            timestamp: new Date(),
            nivel: 'warning',
            mensaje,
            contexto
        });
        console.warn(`[WARNING] ${mensaje}`);
    }
    
    logInfo(mensaje: string, contexto?: Record<string, unknown>): void {
        this.logs.push({
            timestamp: new Date(),
            nivel: 'info',
            mensaje,
            contexto
        });
        console.log(`[INFO] ${mensaje}`);
    }
    
    obtenerLogs(): LogEntry[] {
        return this.logs;
    }
    
    limpiar(): void {
        this.logs = [];
    }
}
```

2. Integra Logger en BibliotecaService:

```typescript
export class BibliotecaService {
    // ...
    private logger: Logger;
    
    constructor(simularErrores: boolean = true, logger?: Logger) {
        // ...
        this.logger = logger || new Logger();
    }
    
    async agregarLibro(libro: Libro): Promise<Libro> {
        try {
            // ...
            this.logger.logInfo('Libro agregado', { id: libro.id, titulo: libro.titulo });
            return libro;
        } catch (error) {
            this.logger.logError('Error al agregar libro', error as Error, { libro });
            throw error;
        }
    }
}
```

3. Escribe tests para el Logger

### Evaluación

- ✅ Logger implementado (5 pts)
- ✅ Integración en BibliotecaService (5 pts)
- ✅ Captura correcta de contexto (3 pts)
- ✅ Tests de Logger (2 pts)

---

## Ejercicio 3: Persistencia con JSON (15 puntos)

### Objetivo

Guardar y cargar datos de libros y usuarios en un archivo JSON.

### Descripción

Actualmente los datos existen solo en memoria. Queremos:
- 💾 Guardar en archivo
- 📂 Cargar al iniciar
- 🔄 Actualizar automáticamente

### Tarea

1. Crea `src/services/PersistenceService.ts`:

```typescript
import * as fs from 'fs';
import * as path from 'path';
import { Libro } from '../models/Libro';
import { Usuario } from '../models/Usuario';

export interface BibliotecaData {
    libros: Libro[];
    usuarios: Usuario[];
}

export class PersistenceService {
    constructor(private filePath: string = './data/biblioteca.json') {
        this.asegurarDirectorio();
    }
    
    private asegurarDirectorio(): void {
        const dir = path.dirname(this.filePath);
        if (!fs.existsSync(dir)) {
            fs.mkdirSync(dir, { recursive: true });
        }
    }
    
    guardar(data: BibliotecaData): void {
        this.asegurarDirectorio();
        fs.writeFileSync(this.filePath, JSON.stringify(data, null, 2));
        console.log(`✅ Datos guardados en ${this.filePath}`);
    }
    
    cargar(): BibliotecaData | null {
        if (!fs.existsSync(this.filePath)) {
            return null;
        }
        const contenido = fs.readFileSync(this.filePath, 'utf-8');
        return JSON.parse(contenido);
    }
    
    existe(): boolean {
        return fs.existsSync(this.filePath);
    }
}
```

2. Integra PersistenceService en BibliotecaService:

```typescript
export class BibliotecaService {
    // ...
    private persistence: PersistenceService;
    
    constructor(
        simularErrores: boolean = true,
        persistence?: PersistenceService
    ) {
        // ...
        this.persistence = persistence || new PersistenceService();
        this.cargarDatos();
    }
    
    private cargarDatos(): void {
        const datos = this.persistence.cargar();
        if (datos) {
            datos.libros.forEach(l => this.libros.set(l.id, l));
            datos.usuarios.forEach(u => this.usuarios.set(u.id, u));
            console.log('✅ Datos cargados desde archivo');
        }
    }
    
    guardarDatos(): void {
        const datos: BibliotecaData = {
            libros: Array.from(this.libros.values()),
            usuarios: Array.from(this.usuarios.values())
        };
        this.persistence.guardar(datos);
    }
}
```

3. Actualiza index.ts para guardar al finalizar:

```typescript
finally {
    console.log('\n=== LIMPIEZA FINAL ===');
    biblioteca.guardarDatos(); // Guardar antes de terminar
    // ...
}
```

4. Escribe tests para PersistenceService

### Evaluación

- ✅ PersistenceService implementado (5 pts)
- ✅ Integración en BibliotecaService (5 pts)
- ✅ Guardar y cargar funcionan correctamente (3 pts)
- ✅ Tests de persistencia (2 pts)

---

## Ejercicio 4: Validación Avanzada (10 puntos)

### Objetivo

Implementar un validador más robusto con reglas configurable.

### Tarea

Crea `src/validators/Validator.ts`:

```typescript
export interface ValidationRule<T> {
    test(value: T): boolean;
    message: string;
}

export class Validator<T> {
    private rules: ValidationRule<T>[] = [];
    
    agregar(rule: ValidationRule<T>): this {
        this.rules.push(rule);
        return this;
    }
    
    validar(value: T): { valido: boolean; errores: string[] } {
        const errores: string[] = [];
        
        for (const rule of this.rules) {
            if (!rule.test(value)) {
                errores.push(rule.message);
            }
        }
        
        return {
            valido: errores.length === 0,
            errores
        };
    }
}
```

Úsalo en los modelos.

### Evaluación

- ✅ Validator implementado (5 pts)
- ✅ Uso en modelos (3 pts)
- ✅ Tests (2 pts)

---

## Ejercicio 5: CLI Interactiva (20 puntos)

### Objetivo

Crear una interfaz de línea de comando interactiva.

### Tarea

Crea `src/cli/BibliotecaCLI.ts` que permita:

```
> Biblioteca CLI
? Qué deseas hacer?
  1. Agregar libro
  2. Buscar libro
  3. Realizar préstamo
  4. Devolver libro
  5. Salir
```

Usa la librería `https://www.npmjs.com/package/prompt-sync`:

```bash
npm install prompt-sync
```

Implementa un menú interactivo que permita todas las operaciones.

### Evaluación

- ✅ CLI funcional (10 pts)
- ✅ Todos los comandos implementados (5 pts)
- ✅ Manejo de errores en CLI (3 pts)
- ✅ Tests (2 pts)

---

## Ejercicio 6: Middleware de Errores Global (10 puntos)

### Objetivo

Crear un middleware que capture TODOS los errores no manejados.

### Tarea

```typescript
export interface ErrorMiddleware {
    handle(error: Error): void;
}

export class GlobalErrorHandler implements ErrorMiddleware {
    private handlers: Map<string, (error: Error) => void> = new Map();
    
    registrar(tipo: string, handler: (error: Error) => void): void {
        this.handlers.set(tipo, handler);
    }
    
    handle(error: Error): void {
        const tipo = error.constructor.name;
        const handler = this.handlers.get(tipo);
        if (handler) {
            handler(error);
        } else {
            console.error('Error no manejado:', error);
        }
    }
}
```

---

## Criterios de Entrega de Ejercicios Adicionales

Para cada ejercicio que completes:

✅ Código funcional y compilable
✅ Tests pasando
✅ Documentación clara
✅ Commits descriptivos
✅ En rama separada (optional)

Si completas **todos** los ejercicios adicionales:
- **5 puntos extra en la nota final**
- Se considera para puntuación máxima

Si completas **3-4** ejercicios:
- **+3 puntos extra**

Si completas **1-2** ejercicios:
- **+1.5 puntos extra**

---

## Entregas Recomendadas

**Mínimo (Obligatorio):**
- Proyecto base implementado
- Todos los tests pasando
- Pull Request creado

**Recomendado:**
- Proyecto base + 2 ejercicios adicionales
- +5 puntos de bonificación

**Excelente:**
- Proyecto base + 5 ejercicios adicionales
- +10 puntos de bonificación
- Puntuación máxima

---

¿Necesitas ayuda? Abre un **Issue** en GitHub 💬

Buena suerte! 🚀
