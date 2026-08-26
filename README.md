# Focus · Landing v2

Landing page de [Focus](https://focusagents.cloud), agencia latinoamericana de automatización con inteligencia artificial.

HTML, CSS y JavaScript sin build ni dependencias. Se despliega como sitio estático.

## Verla en local

Cualquier servidor estático sirve:

```
npx serve .
python -m http.server 3000
```

## Estructura

```
index.html      la página completa
styles.css      tokens y estilos
script.js       secuencia de carga, revelados, sectores, contadores y formulario
img/            imágenes en WebP
logos/          símbolo de Focus para el favicon
```

## Decisiones de diseño

**Color.** Los seis del brandbook de Focus: `#F8F8F6` papel, `#080808` tinta, `#0055FF` azul, `#3366FF` azul de interacción, `#555555` y `#888888` grises.

En el cuerpo de la página el azul no decora: marca tiempo que el negocio recupera y aquello sobre lo que se puede hacer clic. Por eso el registro del problema es blanco y el de la solución es azul. En el hero el azul además acentúa el titular, siguiendo la landing original de Focus.

Sobre fondo negro el azul da 3.57:1, suficiente para cifras grandes pero no para texto pequeño. Ahí el azul se queda en el borde, la barra o el punto, y el texto pasa a blanco.

**Tipografía.** DM Sans y DM Mono, cargadas desde Google Fonts. El mono lleva la escala grande (duraciones, cifras, porcentajes) y el sans se queda en tamaños moderados.

**El hero.** La foto de la apertura ocupa todo el fondo a pantalla completa. En escritorio se ancla a la derecha y sangra por el borde, con una máscara lateral que la funde en el negro; en vertical baja al tercio inferior, debajo del CTA. El iris queda siempre fuera de la columna de texto.

**Las fotos oscuras van en franjas negras a sangre completa**, nunca flotando sobre el papel. Enmascarar una foto oscura sobre fondo claro deja halos grises; sobre negro funde sola.

**Numeración.** Solo la sección de proceso lleva 01 a 04, porque ahí el orden es información real. Las fricciones se etiquetan por cuándo ocurren en la semana, no por número.

## Accesibilidad

- Foco de teclado visible en todos los elementos interactivos.
- `prefers-reduced-motion` respetado: la página se muestra completa y quieta.
- Contraste AA verificado en todas las combinaciones de texto.
- Sectores navegables con flechas, Home y End.

## Formulario

Postea a `https://n8n.focusagents.cloud/webhook/lead` con el campo `origen: "landing-v2"`, que permite separar estos leads de los de la landing anterior. Si el webhook falla, el lead queda guardado en `localStorage` y la conversación continúa por WhatsApp.

## Qué NO aparece, y por qué

- **Testimonios, logos de clientes o casos de éxito.** Focus todavía no los tiene. La confianza se apoya en las garantías del contrato y en el fundador.
- **Precios.** Dependen del alcance y salen del diagnóstico.
- **Cifras de resultado.** No se publican números sin fuente.
- **Promesas de resultado comercial.** Solo se compromete el funcionamiento técnico acordado y la garantía de 30 días.

## Imágenes

`img/jorge.webp` es una foto real. Las otras cinco se generaron para esta página:

| Archivo | Dónde se usa |
|---|---|
| `hero-aper.webp` | Fondo del hero |
| `noche.webp` | Franja oscura entre el problema y el mecanismo |
| `sistema.webp` | Sección del mecanismo |
| `salud.webp` | Panel del sector clínicas |
| `taller.webp` | Fondo de la franja de garantías |

Todas en WebP. El conjunto pesa 116 KB.

## Favicons

`logos/focus_simbolo_64px_fondo-blanco.svg` y `..._fondo-negro.svg` no llevan rectángulo de fondo, así que en la pestaña se ve el símbolo y no un cuadrado. Se sirven por `prefers-color-scheme`: trazo negro para tema claro, trazo blanco para tema oscuro.

Esos archivos usan `#0d52ff` en el punto central, no el `#0055FF` del brandbook. La diferencia es imperceptible a 16px, pero conviene unificarlos si se usan a mayor tamaño.
