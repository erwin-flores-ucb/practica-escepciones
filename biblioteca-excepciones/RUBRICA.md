# 📊 Rubrica de Evaluación

## Puntuación Total: 110 Puntos

### 1. Jerarquía de Errores (20 puntos)

| Criterio | Puntos | Descripción |
|----------|--------|-------------|
| Clases de error bien definidas | 10 | Todas las clases de error extienden correctamente, tienen código y nivel |
| Errores específicos implementados | 10 | ValidationError, ResourceNotFoundError, BusinessRuleError, DatabaseError, y variantes |

**Requisitos:**
- ✅ BibliotecaError es la clase base
- ✅ Todas extienden correctamente con super()
- ✅ Tienen propiedades: codigo, nivel, message
- ✅ Type guards funcionan correctamente

### 2. Validaciones con ValidationError (15 puntos)

| Criterio | Puntos | Descripción |
|----------|--------|-------------|
| Validación de Libro | 8 | Título, autor, ISBN, año |
| Validación de Usuario | 7 | Nombre, email |

**Requisitos:**
- ✅ Acumula múltiples errores en Map
- ✅ El método agregarError actualiza el mensaje
- ✅ Los validadores lanzan error si hay errores
- ✅ Las reglas de validación son correctas

### 3. Manejo de Errores en Servicios (20 puntos)

| Criterio | Puntos | Descripción |
|----------|--------|-------------|
| Métodos de servicio implementados | 10 | agregarLibro, buscarLibro, realizarPrestamo, devolverLibro |
| Manejo de excepciones | 10 | Try-catch, re-lanzamiento, conversión de errores |

**Requisitos:**
- ✅ Los métodos son async correctamente
- ✅ Capturan BibliotecaError y los re-lanzan
- ✅ Convierten errores genéricos en personalizados
- ✅ La lógica de negocio es correcta
- ✅ Simulación de error de BD funciona

### 4. Type Guards y Manejo de Errores (15 puntos)

| Criterio | Puntos | Descripción |
|----------|--------|-------------|
| Type guards correctos | 8 | Functions que discriminan tipos |
| Función manejarError | 7 | Maneja todos los tipos de error apropiadamente |

**Requisitos:**
- ✅ Cada error tiene su type guard
- ✅ Los type guards usan instanceof correctamente
- ✅ La función manejarError produce mensajes claros
- ✅ Utiliza type guards para discriminar

### 5. Try-Catch-Finally (15 puntos)

| Criterio | Puntos | Descripción |
|----------|--------|-------------|
| Estructura correcta en index.ts | 8 | Try ejecuta operaciones, catch maneja errores |
| Finally con limpieza | 7 | Bloque finally ejecuta siempre |

**Requisitos:**
- ✅ El try contiene múltiples operaciones
- ✅ El catch usa manejarError
- ✅ El finally se ejecuta siempre
- ✅ Sin errores no capturados
- ✅ Manejo de promesas con .catch()

### 6. Código Limpio y Organizado (10 puntos)

| Criterio | Puntos | Descripción |
|----------|--------|-------------|
| Estructura de directorios | 3 | Organización clara en carpetas |
| Nombres significativos | 3 | Variables, funciones, clases bien nombradas |
| Código comentado | 2 | Comentarios JSDoc donde es necesario |
| Sin errores de compilación | 2 | npm run build compila sin errores |

### 7. Pruebas Unitarias (Incluido en puntos anteriores pero evaluado aquí)

| Criterio | Descripción |
|----------|-------------|
| Jest configurado correctamente | jest.config.js existe y funciona |
| Suite de pruebas completa | Cubre validación, servicios, errores |
| Pruebas de excepción | Verifica que se lanzan los errores esperados |
| Cobertura > 70% | npm run test:coverage muestra buena cobertura |

### 8. GitHub Actions (Extra, no obligatorio)

| Criterio | Descripción |
|----------|-------------|
| Workflow configurado | .github/workflows/test.yml existe |
| Tests automáticos | Los tests se ejecutan en push y PR |
| Badge de estado | Se muestra el estado de los tests |

---

## Puntuación por Completitud

```
110-100 pts  → 5.0 (Excelente)
99-88 pts    → 4.5 (Muy Bien)
87-76 pts    → 4.0 (Bien)
75-64 pts    → 3.5 (Satisfactorio)
63-52 pts    → 3.0 (Aprobado)
< 52 pts     → Reprobado
```

## Criterios Adicionales

### ✅ Aspectos Positivos (suma puntos)

- Documentación clara en comentarios: +5 pts
- Ejercicios adicionales completados: +15 pts
- Código particularmente limpio: +3 pts
- Casos de error bien manejados: +3 pts

### ❌ Aspectos Negativos (resta puntos)

- No compila: -10 pts
- Tests no pasan: -15 pts
- Código no ejecutable: -20 pts
- Copia evidente: -50 pts (reprobado automático)
- No hacer commit o historio vacío: -10 pts

## Checklist de Evaluación

```
Jerarquía de Errores
☐ BibliotecaError es clase base
☐ ValidationError acumula errores
☐ ResourceNotFoundError implementado
☐ BusinessRuleError implementado
☐ Todos los errores específicos implementados
☐ Todos extienden correctamente

Validaciones
☐ Libro.validar valida título
☐ Libro.validar valida autor
☐ Libro.validar valida ISBN
☐ Libro.validar valida año
☐ Usuario.validar valida nombre
☐ Usuario.validar valida email

Servicios
☐ agregarLibro funciona
☐ buscarLibro lance ResourceNotFoundError
☐ listarLibrosDisponibles funciona
☐ realizarPrestamo valida todo
☐ devolverLibro funciona
☐ agregarUsuario funciona

Code Quality
☐ npm run build compila sin errores
☐ npm test pasa todos los tests
☐ npm run test:coverage > 70%
☐ Código formateado correctamente
☐ Sin console.log de debugging
☐ Comentarios claros donde necesario

GitHub
☐ Commit con mensaje descriptivo
☐ Push realizado
☐ Pull Request abierto
☐ .github/workflows/test.yml presente
```

## Retroalimentación Común

### ✅ Bien Hecho
- "Excelente manejo de tipos con type guards"
- "Jerarquía de errores bien diseñada"
- "Tests completos y enfocados"
- "Código muy legible"

### ⚠️ A Mejorar
- "Faltan comments JSDoc"
- "Errores genéricos en lugar de específicos"
- "Type guards incompletos"
- "Validaciones no acumulan errores"
- "Tests sin cubrir casos de error"
- "Manejo de errores inconsistente"

### ❌ Crítico
- "Código no compila"
- "Tests no pasan"
- "Métodos async sin await"
- "Errores no discriminados correctamente"
- "Falta de try-catch donde es necesario"

---

**Fecha de Entrega:** [Especificar]
**Profesora:** [Nombre]
**Periodo:** [Semestre/Cuatrimestre]
