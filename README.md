# Portfolio v2 — Erika Mejías

Reemplazo progresivo de [erive5.github.io/portfolio](https://erive5.github.io/portfolio/).
Se construye en incrementos pequeños; cada uno deja el sitio funcionando y publicado.

- **Preview:** https://erive5.github.io/portfolio-v2/
- **Producción actual (no se toca todavía):** https://erive5.github.io/portfolio/
- **Stack:** Astro 5 (static) · GitHub Pages vía Actions

---

## Incremento 00 — Una página en blanco, publicada

**Qué valido:** que la cadena `push → Actions → build → Pages` funciona y que el
base path resuelve. Es el riesgo técnico nº1 del proyecto y se elimina el primer
día, cuando todavía no hay nada que arreglar.

**Fuera de alcance:** diseño, contenido, secciones, dominio propio, tocar el repo
viejo.

### Puesta en marcha

```bash
# 1. Instalar dependencias
npm install

# 2. Levantar en local — abre http://localhost:4321/portfolio-v2/
#    OJO: en local la URL TAMBIÉN lleva /portfolio-v2/. Si abres
#    localhost:4321 a secas verás un 404, y es correcto.
npm run dev

# 3. Compilar y revisar el resultado estático
npm run build
npm run preview
```

### Subirlo a GitHub

```bash
git init
git add .
git commit -m "Incremento 00: página en blanco publicada"
git branch -M main
git remote add origin https://github.com/erive5/portfolio-v2.git
git push -u origin main
```

Crea el repo en GitHub **antes** con el nombre exacto `portfolio-v2` (público),
y sin README ni .gitignore — este proyecto ya los trae.

### Activar GitHub Pages

En el repo nuevo: **Settings → Pages → Build and deployment → Source:
`GitHub Actions`**.

No elijas "Deploy from a branch". Si eliges esa opción, Pages intenta servir el
código fuente en vez del build y no funciona nada.

El primer despliegue tarda 1–2 minutos. Lo sigues en la pestaña **Actions**.

### Criterio de terminado

- [ ] `https://erive5.github.io/portfolio-v2/` carga y muestra el texto
- [ ] El texto se ve con tipografía de sistema, no con la serif por defecto del
      navegador → el pipeline de CSS funciona
- [ ] **Hay un favicon rosa en la pestaña** → las rutas a `public/` resuelven con
      el base path. Esta es la comprobación clave: si el favicon aparece,
      `base` está bien configurado
- [ ] La consola del navegador (F12) no muestra ningún 404
- [ ] Cambias una palabra, haces push, y en ~2 minutos se ve en la URL pública
- [ ] El repo `portfolio` sigue exactamente como estaba

Cuando los seis estén marcados, el incremento 00 está cerrado.

---

## La regla que hay que respetar en todos los incrementos

Este sitio **no vive en la raíz del dominio**. Vive en un subdirectorio:

```
https://erive5.github.io/portfolio-v2/
\_______ site _______/\____ base ____/
```

Consecuencia práctica, y es la causa del 90% de los sitios de Astro rotos en
Pages: **nunca escribas rutas absolutas a mano.**

```astro
❌ <a href="/proyectos">            ❌ <img src="/foto.jpg">
✅ <a href={`${base}proyectos`}>    ✅ <img src={`${base}foto.jpg`}>
```

donde `const base = import.meta.env.BASE_URL;`

Las rutas relativas entre páginas de Astro (`<a href="/proyectos/">` generadas
por el router) sí se ajustan solas, pero todo lo que apunte a `public/` o esté
escrito a mano, no. Ante la duda, usa `base`.

---

## Estructura

```
portfolio-v2/
├── .github/workflows/deploy.yml   # publica en cada push a main
├── astro.config.mjs               # site + base ← lo más importante
├── public/
│   └── favicon.svg                # sonda para verificar el base path
├── src/
│   ├── pages/index.astro          # la única página, por ahora
│   └── styles/base.css            # 4 reglas; se borra en el incremento 01
└── README.md
```

## Siguiente

**Incremento 01 — Reset, dos tipografías y seis colores.** Crear
`src/styles/global.css` con las variables de la paleta y el par tipográfico
(Newsreader + Archivo), verificar contraste ≥ 4.5:1, y borrar `base.css`.

En paralelo, sin depender de nada: **incremento 02 — inventario de contenido**.

## Cuando llegue el momento de reemplazar el portfolio actual (hito 6)

1. En el repo `portfolio`, crear la rama `legacy` desde `main` — así el sitio
   antiguo queda guardado y recuperable.
2. Reemplazar el contenido de `main` por este proyecto.
3. Cambiar `base` a `'/portfolio/'` en `astro.config.mjs`.
4. Settings → Pages → Source: GitHub Actions.
5. Push. Sin ventana de caída y reversible en cualquier momento.
