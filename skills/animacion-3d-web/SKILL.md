---
name: animacion-3d-web
description: Crea animaciones 3D con código, sin Blender - objetos isométricos en SVG, escenas en three.js con luz suave de estudio, transiciones de 2D a 3D sin corte y exportación a video cuadro por cuadro. Incluye un ejemplo que corre solo. Úsala cuando pidan un objeto 3D, un logo con volumen, "que pase de plano a 3D", isométrico, un video de producto hecho en código o que una escena de three.js deje de verse como videojuego.
---

# Animación 3D con código

<img src="ejemplo/muestra.webp" width="360" alt="Un mosaico plano con tres barras que gana volumen y luz">

## Escoge la técnica

| Necesitas | Usa | Por qué |
|---|---|---|
| Un README, un correo, un icono | SVG con CSS | pesa poco y no necesita JavaScript |
| Laptop, celular o tarjeta en una web | CSS 3D | `perspective` y `rotateY`; la pantalla sigue siendo HTML |
| Sombras, materiales, cámara | three.js | hay luz de verdad |
| Personajes, telas, líquidos | Blender | ahí sí conviene |

## Lo que hace que se vea caro

1. **Luz grande.** Una luz puntual da sombras duras. Dibuja el cuadro muchas veces con la luz y el lente movidos un poco, y promedia. Con 32
   pasadas ya se nota; con 64 parece estudio. Está resuelto en [`ejemplo/index.html`](ejemplo/index.html).
2. **Un objeto, una idea.** Si hay tres cosas moviéndose, ninguna importa.
3. **Pocos colores.** Casi todo neutro y un acento.
4. **Orillas redondeadas.** Nada real tiene una arista perfecta: el bisel atrapa la luz.
5. **Sombra de contacto.** Sin ella, todo flota.

## De 2D a 3D sin corte

Es la **misma escena**. Lo plano es verla de frente, desde muy lejos, con un lente muy cerrado y color puro. Al mismo tiempo: acerca la
cámara abriendo el lente para que el objeto no cambie de tamaño, gira y enciende la luz. Que la cámara empiece 0.2 s antes que la luz.

## Tiempo

Cada cuadro se calcula **solo a partir del segundo** en el que va, nunca sumando al cuadro anterior. Así puedes pedir el segundo 3.2, revisar
una foto y repetir un tramo sin rehacer todo.

## Flujo

1. La idea en una frase y qué objeto la cuenta.
2. De 8 a 16 fotos repartidas en el tiempo. Corrige aquí: cuesta segundos.
3. Video completo con [`ejemplo/grabar.mjs`](ejemplo/grabar.mjs).
4. Míralo en el celular y sin sonido.

```bash
npm i playwright && node ejemplo/grabar.mjs salida.mp4        # necesita Chrome y ffmpeg
```

## Errores comunes

- **Se ve lavado:** hay demasiada luz de relleno. Baja el ambiente antes de subir el contraste.
- **Se ve a juguete:** lente muy abierto. Prueba entre 20 y 35 grados.
- **Parpadea:** dos caras en el mismo lugar. Sepáralas un poco.
- **Brinca al girar:** una matriz aplastada del todo no se puede animar. Usa .02 en lugar de 0.
- **La grabación pierde cuadros:** no grabes la pantalla en vivo. Pide cada cuadro y espera a que termine.
