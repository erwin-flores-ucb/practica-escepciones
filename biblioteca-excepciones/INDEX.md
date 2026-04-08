# 📚 Índice de Archivos

## 🎯 Por Dónde Empezar

**Si eres profe que va a usar esto:**
1. Leer [README.md](README.md) - Descripción general
2. Leer [PROYECTO_RESUMEN.md](PROYECTO_RESUMEN.md) - Estadísticas
3. Leer [GITHUB_SETUP.md](GITHUB_SETUP.md) - Configurar GitHub
4. Ejecutar `npm install && npm test` - Verificar que funciona

**Si eres estudiante:**
1. Leer [INSTRUCCIONES.md](INSTRUCCIONES.md) - Guía completa
2. Hacer fork en GitHub
3. Clonar y abrir [src/index.ts](src/index.ts)
4. Ejecutar `npm test` para ver los tests

---

## 📖 Documentación

### Principales
| Archivo | Descripción | Leer si... |
|---------|-------------|-----------|
| [README.md](README.md) | Guía general completa | Quieres entender el proyecto |
| [INSTRUCCIONES.md](INSTRUCCIONES.md) | Paso a paso para estudiantes | Eres estudiante |
| [RUBRICA.md](RUBRICA.md) | Criterios de evaluación | Necesitas saber cómo se evalúa |
| [GITHUB_SETUP.md](GITHUB_SETUP.md) | Configuración en GitHub | Vas a publicar en GitHub |

### Complementarias
| Archivo | Descripción | Leer si... |
|---------|-------------|-----------|
| [EJERCICIOS_ADICIONALES.md](EJERCICIOS_ADICIONALES.md) | 6 ejercicios opcionales | Quieres más desafíos (+15 pts) |
| [PROYECTO_RESUMEN.md](PROYECTO_RESUMEN.md) | Estadísticas y resumen | Necesitas una visión general |
| [INDEX.md](INDEX.md) | Este archivo | Necesitas navegar |

---

## 💻 Código Fuente

### Estructura Principal (`src/`)

#### Errores (`src/errors/`)
| Archivo | Líneas | Contiene |
|---------|--------|----------|
| [BibliotecaErrors.ts](src/errors/BibliotecaErrors.ts) | 110 | 8 clases de error |

**Clases:**
- `BibliotecaError` - Base de todos los errores
- `ValidationError` - Para validaciones
- `ResourceNotFoundError` - Recurso no encontrado
- `BusinessRuleError` - Regla de negocio violada
- `DatabaseError` - Error de BD
- `PrestamoLimiteExcedidoError` - Límite de préstamos
- `UsuarioMorosoError` - Usuario con deuda
- `LibroNoDisponibleError` - Libro no disponible

#### Modelos (`src/models/`)

| Archivo | Líneas | Responsabilidad |
|---------|--------|-----------------|
| [Libro.ts](src/models/Libro.ts) | 65 | Representa un libro |
| [Usuario.ts](src/models/Usuario.ts) | 75 | Representa un usuario |

**Métodos clave:**
- `Libro.validar()` - Valida datos del libro
- `Libro.prestar()` - Marca como prestado
- `Libro.devolver()` - Marca como disponible
- `Usuario.validar()` - Valida datos del usuario
- `Usuario.verificarMorosidad()` - Checa si es deudor

#### Servicios (`src/services/`)

| Archivo | Líneas | Responsabilidad |
|---------|--------|-----------------|
| [BibliotecaService.ts](src/services/BibliotecaService.ts) | 225 | Orquesta toda la lógica |

**Métodos principales:**
- `agregarLibro()` - Agrega un libro
- `buscarLibro()` - Busca por ID
- `listarLibrosDisponibles()` - Lista disponibles
- `realizarPrestamo()` - Préstamo con validaciones
- `devolverLibro()` - Devuelve un libro

#### Cliente Principal

| Archivo | Líneas | Descripción |
|---------|--------|-------------|
| [index.ts](src/index.ts) | 160 | Demo completa con try-catch |

**Incluye:**
- Type guards para errores
- Función `manejarError()`
- Demo que muestra todos los casos

---

## 🧪 Tests

| Archivo | Tests | Cobertura |
|---------|-------|-----------|
| [tests/biblioteca.test.ts](tests/biblioteca.test.ts) | 28 ✅ | > 70% |

**Suites:**
- Validación de Libro (6 tests)
- Métodos de Libro (3 tests)
- Validación de Usuario (4 tests)
- Métodos de Usuario (3 tests)
- BibliotecaService (12 tests)

---

## ⚙️ Configuración

| Archivo | Propósito |
|---------|-----------|
| [package.json](package.json) | Scripts y dependencias |
| [tsconfig.json](tsconfig.json) | Configuración TypeScript |
| [jest.config.js](jest.config.js) | Configuración Jest |
| [.eslintrc.json](.eslintrc.json) | Configuración ESLint |
| [.gitignore](.gitignore) | Archivos a ignorar en Git |

---

## 🔄 GitHub Integration

| Archivo | Propósito |
|---------|-----------|
| [.github/workflows/test.yml](.github/workflows/test.yml) | Tests automáticos |

**Ejecuta:**
- En cada push
- En cada PR
- Tests en Node 18 y 20

---

## 📋 Cómo Leer el Código

### Flujo Recomendado

```
1. Comenzar en BibliotecaErrors.ts
   └─ Entender la jerarquía de errores

2. Ir a Libro.ts y Usuario.ts
   └─ Ver cómo se validan

3. Leer BibliotecaService.ts
   └─ Entender la lógica de negocio

4. Ver index.ts
   └─ Entender cómo se usa todo

5. Leer tests/biblioteca.test.ts
   └─ Ver cómo se verifica
```

### Por Concepto

**Jerarquía de Errores:**
- `src/errors/BibliotecaErrors.ts` - Clases
- `tests/biblioteca.test.ts` - Tests

**Validación:**
- `src/models/Libro.ts` - validar()
- `src/models/Usuario.ts` - validar()
- `tests/biblioteca.test.ts` - Tests de validación

**Manejo de Errores:**
- `src/index.ts` - manejarError()
- `src/index.ts` - ejecutarDemo()
- `tests/biblioteca.test.ts` - Tests de excepciones

---

## 🚀 Comandos Útiles

```bash
# Compilar
npm run build

# Ejecutar demo
npm start

# Ejecutar sin compilar
npm run dev

# Tests
npm test                    # Una vez
npm run test:watch        # Modo vigilancia
npm run test:coverage     # Con cobertura

# Linting
npm run lint

# Ver estructura del proyecto
ls -la src/
find . -name "*.ts" -type f
```

---

## 📊 Estadísticas de Archivos

### Líneas de Código
```
BibliotecaErrors.ts    ~110 líneas
Libro.ts               ~65 líneas
Usuario.ts             ~75 líneas
BibliotecaService.ts   ~225 líneas
index.ts               ~160 líneas
────────────────────────────────
TOTAL CÓDIGO:          ~635 líneas

biblioteca.test.ts     ~300 líneas
────────────────────────────────
TOTAL CON TESTS:       ~935 líneas
```

### Documentación
```
README.md              ~400 líneas
INSTRUCCIONES.md       ~350 líneas
RUBRICA.md             ~200 líneas
GITHUB_SETUP.md        ~150 líneas
EJERCICIOS_ADICIONALES ~350 líneas
PROYECTO_RESUMEN.md    ~300 líneas
────────────────────────────────
TOTAL DOCS:            ~1750 líneas
```

---

## 🎓 Mapeo a Conceptos TSypScript

| Concepto | Donde Aprender |
|----------|-----------------|
| Clases y herencia | BibliotecaErrors.ts |
| Generics | ValidationError, BibliotecaService |
| Tipos discriminados | Type guards en index.ts |
| Async/await | BibliotecaService métodos |
| Maps | BibliotecaService |
| Type guards | index.ts manejarError() |
| Instanceof | Type guards |
| Try-catch | index.ts ejecutarDemo() |
| Extend/implement | Todas las clases |

---

## 🔗 Relaciones Entre Archivos

```
index.ts (Punto de entrada)
├─ Importa BibliotecaService
│  ├─ Importa BibliotecaErrors
│  ├─ Importa Libro
│  └─ Importa Usuario
├─ Importa Libro
├─ Importa Usuario
└─ Importa BibliotecaErrors

BibliotecaService
├─ Usa Libro (read/write)
├─ Usa Usuario (read/write)
├─ Lanza BibliotecaErrors

Libro
├─ Hereda validación
├─ Lanza LibroNoDisponibleError
└─ Lanza ValidationError

Usuario
├─ Lanza ValidationError
└─ Lanza UsuarioMorosoError
```

---

## 📱 Acceso Rápido

**Quiero ver:**
- **Cómo se define un error personalizado** → [BibliotecaErrors.ts L1-20](src/errors/BibliotecaErrors.ts)
- **Cómo se valida un libro** → [Libro.ts L19-48](src/models/Libro.ts#L19-L48)
- **Cómo se realiza un préstamo** → [BibliotecaService.ts L98-140](src/services/BibliotecaService.ts#L98-L140)
- **Cómo se maneja un error** → [index.ts L25-60](src/index.ts#L25-L60)
- **Cómo se testa una excepción** → [biblioteca.test.ts L25-35](tests/biblioteca.test.ts#L25-L35)

---

## ❓ FAQs sobre Archivos

**P: ¿Dónde empiezo a leer?**
R: Empieza en [README.md](README.md) y luego [INSTRUCCIONES.md](INSTRUCCIONES.md)

**P: ¿Dónde están los tests?**
R: En `tests/biblioteca.test.ts` (28 tests)

**P: ¿Cómo se estructura un error?**
R: Ver `src/errors/BibliotecaErrors.ts`

**P: ¿Cómo lanzo un error?**
R: Ver ejemplos en `src/models/Libro.ts` y `src/services/BibliotecaService.ts`

**P: ¿Cómo capturo un error?**
R: Ver `src/index.ts` función `manejarError()`

**P: ¿Dónde están los ejercicios extras?**
R: En [EJERCICIOS_ADICIONALES.md](EJERCICIOS_ADICIONALES.md)

---

## 🔍 Búsqueda Rápida

**Por tipo de contenido:**
- **Clases:** src/errors/*, src/models/*, src/services/*
- **Lógica:** src/services/BibliotecaService.ts
- **Demo:** src/index.ts
- **Tests:** tests/biblioteca.test.ts
- **Docs:** *.md files

**Por concepto:**
- **Jerarquía de errores:** src/errors/BibliotecaErrors.ts
- **Validación:** src/models/*.ts
- **Reglas de negocio:** src/services/BibliotecaService.ts
- **Manejo de errores:** src/index.ts
- **Pruebas:** tests/biblioteca.test.ts

---

**Última actualización:** 8 de abril de 2026
**Estado:** ✅ Completo y funcional
