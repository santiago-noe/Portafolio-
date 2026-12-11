# Portafolio Profesional - Noe Yupanqui Santiago

Portafolio web de una sola página moderno y responsive para presentar mi perfil, habilidades técnicas, proyectos y recomendaciones como estudiante de Ingeniería de Sistemas en la UNSCH.

## Características principales

- Diseño moderno en modo oscuro con estética *glassmorphism*
- Totalmente responsive (móvil, tablet y escritorio)
- Efectos visuales y microinteracciones suaves (gradientes, sombras y transiciones)
- Secciones organizadas:
  - Inicio (`#home`) con navegación fija y descarga de CV
  - Sobre mí (`#about-me`)
  - Experiencia laboral (`#experience`)
  - Habilidades técnicas (`#skills`) con 8 competencias e iconos
  - Proyectos publicados (`#projects`) con captura y enlace a cada sitio
  - Portafolio del curso de Desarrollo Web (`#web-dev`) con acceso a las 12 semanas
  - Recomendaciones (`#recommendations`) con formulario interactivo y ventana emergente de confirmación
  - Formación académica (`#education`)
  - Contacto directo (`#contact`) con formulario que prepara un correo
- Botón flotante para regresar al inicio de la página

## Tecnologías utilizadas

| Área | Tecnologías |
|---|---|
| Frontend | HTML5, CSS3, JavaScript |
| Iconos | [Lucide Icons](https://lucide.dev) incluidos como SVG en la página |
| Tipografía | Plus Jakarta Sans e Inter |

## Estructura del proyecto

```text
Portafolio-/
├── index.html   # Página principal del portafolio
├── style.css    # Estilos CSS personalizados y responsive
├── script.js    # Menú, recomendaciones, popup y formulario de contacto
├── CV.pdf       # Currículum descargable
├── desarrollo-web/  # Portafolio del curso: índice, 12 semanas y demos How To
├── README.md    # Documentación del proyecto
└── img/         # Imágenes del portafolio y proyectos
```

## Cómo ejecutarlo localmente

1. Clona el repositorio:

```bash
git clone https://github.com/santiago-noe/Portafolio-.git
```

2. Abre la carpeta `Portafolio-` en Visual Studio Code y ejecuta `index.html` con **Live Server** (o ábrelo directamente en tu navegador).
