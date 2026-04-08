# Práctica: Sistema de Gestión de Biblioteca con Manejo de Excepciones

## 📚 Descripción

Este proyecto es una práctica educativa sobre manejo de excepciones en TypeScript. Implementa un sistema completo de gestión de biblioteca que demuestra:

- ✅ Creación de jerarquía personalizada de errores
- ✅ Validación con acumulación de errores
- ✅ Manejo de errores en servicios
- ✅ Type guards y discriminación de errores
- ✅ Uso de try-catch-finally
- ✅ Pruebas unitarias con Jest

## 🎯 Objetivos de Aprendizaje

1. **Comprender la jerarquía de errores**: Crear clases de error personalizadas que extiendan Error
2. **Implementar validaciones robustas**: Acumular múltiples errores de validación
3. **Manejo avanzado de errores**: Usar instanceof y type guards
4. **Patrones de error en servicios**: Catch y re-throw de errores personalizados
5. **Control de flujo**: Uso correcto de try-catch-finally
6. **Testing de excepciones**: Escribir pruebas que verifiquen el comportamiento de errores

## 📋 Requisitos Previos

- Node.js 18+ instalado
- npm o yarn
- Conocimientos básicos de TypeScript
- Familiaridad con Git y GitHub

## 🚀 Instalación y Configuración

### 1. Clonar el repositorio

```bash
git clone https://github.com/tu-usuario/biblioteca-excepciones.git
cd biblioteca-excepciones
```

### 2. Instalar dependencias

```bash
npm install
```

### 3. Compilar TypeScript

```bash
npm run build
```

### 4. Ejecutar la demostración

```bash
npm start
```

O para ejecutar directamente sin compilar:

```bash
npm run dev
```

### 5. Ejecutar pruebas

```bash
npm test
```

Ver cobertura de pruebas:

```bash
npm run test:coverage
```

## 📁 Estructura del Proyecto

```
biblioteca-excepciones/
├── src/
│   ├── errors/
│   │   └── BibliotecaErrors.ts      # Jerarquía de errores personalizados
│   ├── models/
│   │   ├── Libro.ts                  # Modelo de Libro con validación
│   │   └── Usuario.ts                # Modelo de Usuario con validación
│   ├── services/
│   │   └── BibliotecaService.ts      # Servicio principal con manejo de errores
│   └── index.ts                      # Punto de entrada con demostración
├── tests/
│   └── biblioteca.test.ts            # Suite de pruebas unitarias
├── package.json
├── tsconfig.json
├── jest.config.js
└── README.md                         # Este archivo
```

## 📖 Conceptos Implementados

### 1. Jerarquía de Errores

```typescript
BibliotecaError (clase base)
├── ValidationError
├── ResourceNotFoundError
├── BusinessRuleError
│   ├── PrestamoLimiteExcedidoError
│   ├── UsuarioMorosoError
│   └── LibroNoDisponibleError
└── DatabaseError
```

### 2. Validación con Acumulación de Errores

El error `ValidationError` permite acumular múltiples errores de validación:

```typescript
const error = new ValidationError();
error.agregarError('campo1', 'mensaje error 1');
error.agregarError('campo2', 'mensaje error 2');
```

### 3. Type Guards

Uso de type guards para discriminar entre tipos de error:

```typescript
function esValidationError(error: unknown): error is ValidationError {
    return error instanceof ValidationError;
}
```

### 4. Manejo de Errores en Servicios

Captura de errores específicos y re-lanzamiento de errores personalizados:

```typescript
catch (error) {
    if (error instanceof BibliotecaError) {
        throw error;
    }
    throw new DatabaseError(...);
}
```

## 🧪 Pruebas

El proyecto incluye una suite completa de pruebas unitarias que cubren:

- ✅ Validación de datos (Libro y Usuario)
- ✅ Métodos de negocio (prestar, devolver)
- ✅ Operaciones de servicio (agregar, buscar, listar)
- ✅ Manejo de errores (excepciones esperadas)
- ✅ Casos límite y errores

Ejecutar pruebas:

```bash
npm test                    # Modo normal
npm run test:watch        # Modo vigilancia
npm run test:coverage     # Con cobertura
```

## 🔄 Flujo de Trabajo para Estudiantes

### 1. Hacer Fork del Repositorio

Haz clic en "Fork" en GitHub para crear tu propia copia

### 2. Clonar tu Fork

```bash
git clone https://github.com/tu-usuario/biblioteca-excepciones.git
cd biblioteca-excepciones
```

### 3. Crear una rama para tu trabajo

```bash
git checkout -b mi-solucion
```

### 4. Instalar y Compilar

```bash
npm install
npm run build
```

### 5. Ejecutar Pruebas

```bash
npm test
```

### 6. Hacer Commit

```bash
git add .
git commit -m "Solución completada"
```

### 7. Hacer Push

```bash
git push origin mi-solucion
```

### 8. Crear Pull Request

Crea un Pull Request en GitHub para que el profesor revise tu código.

## 📊 Resultado Esperado de la Ejecución

```
=== AGREGANDO LIBROS ===
✅ Libro agregado: "El Quijote"
✅ Libro agregado: "Cien años de soledad"
✅ Libro agregado: "1984"
✅ Libro agregado: "El Principito"

=== AGREGANDO USUARIOS ===
👤 Usuario agregado: Ana García
👤 Usuario agregado: Juan Pérez
👤 Usuario agregado: Luis Mora

=== LIBROS DISPONIBLES ===
   📖 El Quijote - Miguel de Cervantes
   📖 Cien años de soledad - Gabriel García Márquez
   📖 1984 - George Orwell
   📖 El Principito - Antoine de Saint-Exupéry

=== REALIZANDO PRÉSTAMOS EXITOSOS ===
📚 Préstamo realizado: "El Quijote" → Ana García
   ✅ Préstamo exitoso: El Quijote
📚 Préstamo realizado: "Cien años de soledad" → Ana García
   ✅ Préstamo exitoso: Cien años de soledad
📚 Préstamo realizado: "1984" → Juan Pérez
   ✅ Préstamo exitoso: 1984

=== PROBANDO LÍMITE DE PRÉSTAMOS ===
❌ Límite excedido: Límite de préstamos excedido. Máximo: 3, Actual: 2

=== PROBANDO USUARIO MOROSO ===
❌ Usuario moroso: Usuario moroso. Deuda: $50, Días de mora: 15

=== PROBANDO LIBRO NO DISPONIBLE ===
❌ Libro no disponible: El libro "El Quijote" no está disponible

=== DEVOLVIENDO LIBRO ===
🔄 Libro devuelto: "El Quijote"
   ✅ Devolución completada

=== ESTADO FINAL ===
   Libros disponibles: 3
   📖 El Quijote - Disponible
   📖 Cien años de soledad - Prestado
   📖 1984 - Prestado
   📖 El Principito - Disponible

=== ESTADO DE USUARIOS ===
   👤 Ana García - 1 préstamo(s) activo(s)
   👤 Juan Pérez - 1 préstamo(s) activo(s)
   👤 Luis Mora - 0 préstamo(s) activo(s)

=== LIMPIEZA FINAL ===
✅ Todos los recursos fueron liberados correctamente
📊 Sistema finalizado
```

## 🎓 Criterios de Evaluación

| Criterio | Puntos |
|----------|--------|
| Jerarquía de errores correctamente implementada | 20 |
| Validaciones con ValidationError | 15 |
| Manejo de errores en servicios | 20 |
| Type guards y función manejarError | 15 |
| Uso correcto de try-catch-finally | 15 |
| Código limpio y organizado | 10 |
| **Total** | **95** |
| Ejercicios adicionales (opcional) | +15 |

## 🔧 Ejercicios Adicionales Opcionales

### Ejercicio 1: Patrón Result

Modifica el método `buscarLibro` para retornar `Result<Libro, Error>` en lugar de lanzar excepción.

### Ejercicio 2: Sistema de Logging

Implementa un sistema de logging que registre:
- Todos los errores con timestamp
- Nivel de severidad (error, warning, info)
- Contexto de la operación

### Ejercicio 3: Persistencia

Implementa persistencia de datos usando archivo JSON:
- Guardar libros y usuarios
- Recuperar datos al iniciar
- Actualizar archivo en cada cambio

## 🐛 Solución de Problemas

### Error: "Cannot find module..."

```bash
npm install
npm run build
```

### Tests no pasan

Asegúrate de que:
1. Compilaste con `npm run build`
2. Todas las clases de error extienden correctamente
3. Los type guards están correctamente implementados

### GitHub Actions fallan

Verifica que:
1. El archivo `.github/workflows/test.yml` existe
2. El repository secret `CODECOV_TOKEN` está configurado (opcional)
3. Los tests pasan localmente antes de hacer push

## 📚 Recursos Adicionales

- [TypeScript Error Handling](https://www.typescriptlang.org/docs/handbook/2/narrowing.html)
- [Jest Documentation](https://jestjs.io/docs/getting-started)
- [GitHub Actions](https://docs.github.com/en/actions)
- [MDN: Error Object](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error)

## 📝 Licencia

MIT - Libre para uso educativo

## ✅ Checklist de Entrega

- [ ] Fork realizado
- [ ] Código compilable (`npm run build`)
- [ ] Todas las pruebas pasan (`npm test`)
- [ ] Código con cobertura > 70%
- [ ] README actualizado (si es necesario)
- [ ] Commits claros y descriptivos
- [ ] Pull Request creado
- [ ] Código revisa y listo para merge

---

**¿Preguntas?** Abre un issue en el repositorio o contacta al profesor.
