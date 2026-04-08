# 🚀 Configuración para GitHub

## Pasos para Crear tu Repositorio en GitHub

### 1. Crear repositorio en GitHub

- Ve a [github.com/new](https://github.com/new)
- **Repository name**: `biblioteca-excepciones`
- **Description**: Sistema de Gestión de Biblioteca con Manejo de Excepciones
- ☐ Selecciona **Public** (para que sea visible)
- ☐ NO inicialices con README (ya tenemos uno)
- ☐ NO agregues .gitignore (ya tenemos uno)
- ☐ Click en **Create repository**

### 2. Configurar repositorio local

```bash
# En el directorio del proyecto
git init
git config user.email "tu@email.com"
git config user.name "Tu Nombre"
git add .
git commit -m "Initial commit: Sistema de gestión de biblioteca"
```

### 3. Conectar con GitHub

```bash
# Reemplaza TU_USUARIO con tu nombre de usuario en GitHub
git branch -M main
git remote add origin https://github.com/TU_USUARIO/biblioteca-excepciones.git
git push -u origin main
```

### 4. Configurar GitHub Actions (Automático)

Una vez que hagas push, GitHub Actions se activará automáticamente porque:
- Ya tenemos `.github/workflows/test.yml` configurado
- Los tests se ejecutarán en cada push y pull request

### 5. Ver Estado de Tests

- [ ] Ve a tu repositorio en GitHub
- [ ] Click en la pestaña **Actions**
- [ ] Verás que el workflow "Tests" se está ejecutando
- [ ] Los tests deberían pasar ✅

## Cómo Hacer Fork (Para Estudiantes)

Si eres estudiante y tu profesor te pasó el enlace del repositorio:

```bash
# 1. FORK en GitHub (hace clic en el botón "Fork")
# https://github.com/PROFESOR/biblioteca-excepciones

# 2. Clona TU fork
git clone https://github.com/TU_USUARIO/biblioteca-excepciones.git
cd biblioteca-excepciones

# 3. Instala dependencias
npm install

# 4. Realiza cambios
# (edita archivos, resuelve ejercicios, etc.)

# 5. Prueba que todo funciona
npm run build
npm test

# 6. Sube tus cambios a tu fork
git add .
git commit -m "Solución completada"
git push origin main

# 7. Crea un Pull Request en GitHub
# Abre https://github.com/TU_USUARIO/biblioteca-excepciones
# Hacer clic en "New Pull Request"
# Selecciona base: PROFESOR/main, compare: TU_USUARIO/main
# Describe tus cambios
# Clic en "Create Pull Request"
```

## Configuraciones Importantes

### Proteger la rama main

**En si eres profesor:**

```
Settings > Branches > Add rule para 'main'
- Require pull request reviews before merging
- Require status checks to pass before merging (GitHub Actions)
- Require branches to be up to date before merging
```

### Configurar Secrets (Opcional)

Para Codecov (cobertura de código):

```
Settings > Secrets and variables > Actions
- Nombre: CODECOV_TOKEN
- Valor: (Token de codecov.io)
```

## Verificar que GitHub Actions Funciona

Después de hacer push, verifica:

```bash
# 1. Ve a Actions en GitHub
# 2. Deberías ver "Tests" en ejecución
# 3. Los tests deberían completarse
# 4. Debería haber un ✅ GREEN si todo pasó
```

## Solución de Problemas

### Error: "Can't find remote repository"

```bash
# Verifica que el remote está correcto
git remote -v

# Si no existe o está mal, actualiza
git remote set-url origin https://github.com/TU_USUARIO/biblioteca-excepciones.git
```

### Error: "Permission denied"

Configura SSH en lugar de HTTPS:

```bash
# Genera la clave SSH (si no la tienes)
ssh-keygen -t ed25519 -C "tu@email.com"

# Agrega la clave pública a GitHub
# Settings > SSH and GPG keys > New SSH key

# Cambia el remote a SSH
git remote set-url origin git@github.com:TU_USUARIO/biblioteca-excepciones.git
```

### GitHub Actions no corre

Verifica:
1. El archivo `.github/workflows/test.yml` existe
2. La sintaxis YAML es correcta
3. Hiciste push a la rama `main`
4. Fueron incluidos todos los archivos

## Envío de Práctica

**Si eres alumno, debes:**

✅ Hacer fork del repositorio
✅ Resolver todo lo solicitado
✅ Verificar que `npm test` pase
✅ Hacer push a tu fork
✅ Crear Pull Request hacia el repositorio original

**El profesor verá:**

✅ Tu código en el Pull Request
✅ Los tests pasando (GitHub Actions)
✅ Tu progreso en Los Commits
✅ Comentarios y cambios en el PR

## Badges para README

Puedes agregar badges al README para mostrar el estado:

```markdown
![Tests](https://github.com/TU_USUARIO/biblioteca-excepciones/workflows/Tests/badge.svg)
![Node.js](https://img.shields.io/badge/node-%3E%3D18-brightgreen)
![TypeScript](https://img.shields.io/badge/TypeScript-5.3-blue)
```

## Próximos Pasos

1. ✅ Crear repositorio en GitHub
2. ✅ Hacer push de este código
3. ✅ Verificar que GitHub Actions funciona
4. ✅ (Estudiantes) Hacer fork y resolver ejercicios
5. ✅ (Estudiantes) Crear Pull Request

---

¿Preguntas? Abre un **Issue** en GitHub 💬
