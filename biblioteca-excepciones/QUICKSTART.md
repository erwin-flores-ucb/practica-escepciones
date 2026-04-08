# ⚡ Quick Start

## 30 Segundos

```bash
# Clone
cd /path/to/proyecto
cd biblioteca-excepciones

# Install
npm install

# Run
npm start

# Test
npm test
```

**Listo! 🎉**

---

## Primeras 5 Minutos

### 1️⃣ Entender la Estructura
```
src/
├── errors/        → Clases de erro
├── models/        → Libro y Usuario
├── services/      → BibliotecaService
└── index.ts       → Demo principal
```

### 2️⃣ Ver el código ejecutarse
```bash
npm start
```

Output esperado: Biblioteca funcionando con diferentes casos de error.

### 3️⃣ Ejecutar pruebas
```bash
npm test
```

Deberías ver: `28 passed` ✅

### 4️⃣ Ver la demo editando
```bash
# Edita src/index.ts
# Cambia algo
npm run dev
```

---

## 20 Minutos

### Leer en orden:
1. `README.md` - Overview (5 min)
2. `src/errors/BibliotecaErrors.ts` - Jerarquía (3 min)
3. `src/models/Libro.ts` - Validación (3 min)
4. `src/services/BibliotecaService.ts` - Lógica (6 min)
5. `src/index.ts` - Manejo de errores (3 min)

---

## Para Profesores

### Setup (5 min)
```bash
npm install
npm test
npm start
```

### Publicar en GitHub (10 min)
1. Crear repo en github.com/new
2. ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/TU_USUARIO/biblioteca-excepciones.git
   git push -u origin main
   ```
3. Verificar en Actions tab que los tests corren

### Compartir con estudiantes (2 min)
- Enviar link del repo
- Pedir que hagan fork
- Los tests corren automáticamente

---

## Para Estudiantes

### Setup (5 min)
```bash
# 1. Fork en GitHub (click "Fork")

# 2. Clone tu fork
git clone https://github.com/TU_USUARIO/biblioteca-excepciones.git
cd biblioteca-excepciones

# 3. Install
npm install

# 4. Verificar que funciona
npm test
```

### Entregar (3 min)
```bash
# 1. Haz cambios
# (resuelve ejercicios, agrega código)

# 2. Tests deben pasar
npm test

# 3. Subir
git add .
git commit -m "Mi solución"
git push origin main

# 4. Pull Request
# En GitHub, click "New Pull Request"
```

---

## Troubleshooting Rápido

| Problema | Solución |
|----------|----------|
| `npm: command not found` | Instala Node.js de nodejs.org |
| `Cannot find module` | Ejecuta `npm install` |
| `Tests fail` | Ejecuta `npm run build` primero |
| `Port already in use` | Cambia el puerto en package.json |
| `Git error` | Configura `git config user.name/email` |

---

## Documentación

**Quick references:**
- [INDEX.md](INDEX.md) - Navigate files
- [INSTRUCCIONES.md](INSTRUCCIONES.md) - Detailed guide for students
- [RUBRICA.md](RUBRICA.md) - Grading rubric
- [EJERCICIOS_ADICIONALES.md](EJERCICIOS_ADICIONALES.md) - Extra challenges

**Full docs:**
- [README.md](README.md) - Complete guide
- [ESTRUCTURA.md](ESTRUCTURA.md) - Visual diagram
- [GITHUB_SETUP.md](GITHUB_SETUP.md) - GitHub setup

---

## Key Commands

```bash
npm install          # Install dependencies
npm run build        # Compile TypeScript
npm start            # Run demo
npm run dev          # Run without compiling
npm test             # Run tests
npm run test:watch   # Watch tests
npm run test:coverage # Coverage report
npm run lint         # Check code
```

---

## Project at a Glance

```
✅ 8 Error Classes (Jerarquía completa)
✅ 2 Models (Libro, Usuario)
✅ 1 Service (BibliotecaService)
✅ 28 Tests (All passing)
✅ ~635 Lines of Code
✅ 70%+ Coverage
✅ GitHub Actions (Automático)
✅ 1700+ Lines Documentation
```

---

## Next Steps

**Profesor:**
1. Read [README.md](README.md)
2. Run `npm test` - should see ✅
3. Create GitHub repo
4. Share link with class

**Estudiante:**
1. Fork el repo
2. Clone a tu máquina
3. `npm install && npm test`
4. Haz cambios
5. `git push`
6. Crear Pull Request

---

## Support

**Questions?**
- Read [INSTRUCCIONES.md](INSTRUCCIONES.md)
- Check [INDEX.md](INDEX.md)
- Open issue on GitHub

**Want more?**
- See [EJERCICIOS_ADICIONALES.md](EJERCICIOS_ADICIONALES.md) (+15 pts)

---

**Ready? Start with `npm install && npm test`** ✨
