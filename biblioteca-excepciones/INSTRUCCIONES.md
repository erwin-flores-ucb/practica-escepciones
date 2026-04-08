# 📖 Guía Detallada para Estudiantes

## Inicio Rápido

### Paso 1: Preparar el Entorno

```bash
# 1. Hacer fork del repositorio en GitHub
# (Click en el botón "Fork" en la página del repo)

# 2. Clonar tu fork
git clone https://github.com/TU_USUARIO/biblioteca-excepciones.git

# 3. Entrar al directorio
cd biblioteca-excepciones

# 4. Instalar dependencias
npm install

# 5. Compilar el proyecto
npm run build

# 6. Ejecutar las pruebas
npm test
```

## Comprensión del Proyecto

### ¿Qué es este trabajo?

Un sistema para gestionar préstamos de libros en una biblioteca que:
- 📚 Mantiene registro de libros
- 👥 Gestiona usuarios
- 🔄 Controla préstamos y devoluciones
- ⚠️ Maneja errores de manera sofisticada

### Conceptos Principales

#### 1. **Errores Personalizados**

En lugar de errores genéricos, usamos errores específicos:

```typescript
// ❌ Malo
throw new Error("Algo salió mal");

// ✅ Bueno
throw new PrestamoLimiteExcedidoError(3, 2);
throw new UsuarioMorosoError(50, 15);
throw new ResourceNotFoundError('Libro', 123);
```

#### 2. **Type Guards**

Permiten discriminar entre tipos de errores:

```typescript
function esValidationError(error: unknown): error is ValidationError {
    return error instanceof ValidationError;
}

if (esValidationError(error)) {
    // Ahora sabemos que 'error' es ValidationError
    error.errores.forEach((msg, campo) => {
        console.log(`${campo}: ${msg}`);
    });
}
```

#### 3. **Try-Catch-Finally**

Estructura completa de manejo:

```typescript
try {
    // Código que puede lanzar excepción
    await biblioteca.realizarPrestamo(1, 1);
} catch (error) {
    // Captura y maneja el error
    console.log(manejarError(error));
} finally {
    // Se ejecuta siempre, para limpieza
    console.log('Operación completada');
}
```

## 🏗️ Estructura del Código

### Carpeta: `src/errors/`

**BibliotecaErrors.ts** - Define todas las excepciones

```
BibliotecaError (base)
├── ValidationError (validación)
├── ResourceNotFoundError (no encontrado)
├── BusinessRuleError (regla de negocio)
│   ├── PrestamoLimiteExcedidoError
│   ├── UsuarioMorosoError
│   └── LibroNoDisponibleError
└── DatabaseError (base de datos)
```

**Cuándo usar cada una:**

| Error | Cuándo Usar | Ejemplo |
|-------|-----------|---------|
| ValidationError | Datos inválidos | ISBN formato incorrecto |
| ResourceNotFoundError | Recurso no existe | Libro con ID 999 no existe |
| PrestamoLimiteExcedidoError | Demasiados préstamos | Usuario ya tiene 3 libros |
| UsuarioMorosoError | Usuario tiene deuda | Usuario con 15 días de mora |
| LibroNoDisponibleError | Libro está prestado | Intenta prestar un libro ya prestado |
| DatabaseError | Error de BD | Error de conexión simulado |

### Carpeta: `src/models/`

**Libro.ts** - Representa un libro

```typescript
const libro = new Libro(
    1,                              // id
    'El Quijote',                  // titulo
    'Cervantes',                   // autor
    '9788420412146',               // isbn
    true,                          // disponible
    1605                           // anioPublicacion
);

// Validar datos
Libro.validar({ titulo: 'OK', autor: 'OK', isbn: '123', anioPublicacion: 2024 });

// Prestar
libro.prestar();  // Marca como no disponible

// Devolver
libro.devolver(); // Marca como disponible
```

**Usuario.ts** - Representa un usuario

```typescript
const usuario = new Usuario(
    1,                     // id
    'Juan Pérez',         // nombre
    'juan@email.com',     // email
    false,                // moroso
    0,                    // deuda
    0                     // diasMora
);

// Validar datos
Usuario.validar(usuarioData);

// Verificar que no sea moroso
usuario.verificarMorosidad(); // Lanza error si es moroso

// Registrar préstamo
usuario.registrarPrestamo(1); // Agrega libro.id a sus préstamos
```

### Carpeta: `src/services/`

**BibliotecaService.ts** - Orquesta todo

```typescript
const biblioteca = new BibliotecaService();

// Agregar libro
await biblioteca.agregarLibro(libro);

// Buscar libro
const libro = await biblioteca.buscarLibro(1);

// Listar libros disponibles
const disponibles = await biblioteca.listarLibrosDisponibles();

// Agregar usuario
biblioteca.agregarUsuario(usuario);

// Realizar préstamo
const resultado = await biblioteca.realizarPrestamo(usuarioId, libroId);

// Devolver libro
await biblioteca.devolverLibro(usuarioId, libroId);
```

## 💻 Ejecución

### Opción 1: Ejecutar la demostración

```bash
npm start
```

Mostrará un ejemplo completo con:
- ✅ Casos exitosos
- ❌ Casos de error
- 📊 Estado final

### Opción 2: Desarrollo rápido (sin compilar)

```bash
npm run dev
```

Compila y ejecuta automáticamente.

### Opción 3: Ejecutar solo los tests

```bash
npm test
```

## 🧪 Pruebas Unitarias

### Ver qué se prueba

```typescript
// tests/biblioteca.test.ts

describe('ValidationError', () => {
    it('debería lanzar si el título está vacío', () => {
        expect(() => Libro.validar({ titulo: '' }))
            .toThrow(ValidationError);
    });
});
```

### Ejecutar pruebas específicas

```bash
# Todas las pruebas
npm test

# Solo pruebas de validación
npm test -- -t "Validación"

# Con cobertura
npm run test:coverage

# En modo visor (actualiza con cambios)
npm run test:watch
```

## 🔧 Flujo de Trabajo Recomendado

### Día 1: Entender la Estructura

1. Lee `README.md`
2. Examina la estructura en `src/`
3. Lee `BibliotecaErrors.ts`
4. Ejecuta `npm start` y ve el funcionamiento

### Día 2: Modificae y Experimenta

1. Abre `src/index.ts`
2. Modifica el código de demostración
3. Agrega más pruebas
4. Experimenta lanzando errores

### Día 3: Implementa Cambios

Si hay tareas específicas (ejercicios adicionales):
1. Crea una rama: `git checkout -b mi-rama`
2. Implementa cambios
3. Ejecuta tests: `npm test`
4. Verifica cobertura: `npm run test:coverage`
5. Haz commit: `git commit -m "Descripción"`
6. Push: `git push origin mi-rama`
7. Crea Pull Request

## 📊 Git Workflow

### Configurar Git (primera vez)

```bash
git config --global user.name "Tu Nombre"
git config --global user.email "tu@email.com"
```

### Workflow comunes

**Crear rama para nueva tarea:**
```bash
git checkout -b nueva-caracteristica
```

**Ver cambios:**
```bash
git status
git diff src/models/Libro.ts
```

**Guardar cambios:**
```bash
git add src/
git commit -m "Descripción clara del cambio"
```

**Publicar cambios:**
```bash
git push origin nueva-caracteristica
```

**Ver historial:**
```bash
git log --oneline
```

## ⚠️ Errores Comunes y Soluciones

### Error: "npm command not found"

**Solución:** Instala Node.js desde [nodejs.org](https://nodejs.org/)

```bash
# Verifica que está instalado
node --version
npm --version
```

### Error: "Cannot find module '@types/node'"

**Solución:**
```bash
npm install
npm run build
```

### Tests fallan

**Solución:**
1. Asegúrate de compilar: `npm run build`
2. Verifica que todos los archivos estén creados
3. Lee el mensaje de error detalladamente
4. Intenta: `npm install && npm run build`

### Código no compila

**Solución:**
1. Lee los errores de TypeScript
2. Verifica que los tipos coincidan
3. Usa `npm run build` para ver errores claros

## 📋 Checklist para Aprobar

- [ ] Proyecto compila sin errores: `npm run build` ✅
- [ ] Todos los tests pasan: `npm test` ✅
- [ ] Cobertura > 70%: `npm run test:coverage`
- [ ] Código está formateado y limpio
- [ ] Commits son claros y descriptivos
- [ ] README está actualizado (si es necesario)
- [ ] No hay archivos sensibles (credenciales)
- [ ] Pull Request creado con descripción

## 🆘 Recursos de Ayuda

### Si tienes preguntas sobre:

**TypeScript**
- [TypeScript Docs](https://www.typescriptlang.org/docs/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/)

**Jest (Testing)**
- [Jest Docs](https://jestjs.io/)
- [Testing Async Code](https://jestjs.io/docs/asynchronous)

**Git**
- [Git Docs](https://git-scm.com/docs)
- [GitHub Guides](https://guides.github.com/)

**Excepciones en JavaScript**
- [MDN: Error](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error)
- [MDN: Try...Catch](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/try...catch)

**Contacto:**
- 📧 Email: profesor@email.com
- 💬 Issues en GitHub: Abre un issue con tu pregunta
- 💬 Discussions: Participa en las discusiones

## 🎯 Objetivos de Aprendizaje

Después de completar este proyecto, deberías saber:

✅ Crear jerarquías de errores personalizadas
✅ Usar instanceof para discriminar errores
✅ Implementar type guards efectivos  
✅ Manejar errores en código asincrónico
✅ Escribir pruebas para excepciones
✅ Usar try-catch-finally correctamente
✅ Trabajar con Git y GitHub
✅ Usar TypeScript de forma avanzada

---

¡Buena suerte! 🚀
