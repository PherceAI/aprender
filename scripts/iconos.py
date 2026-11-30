"""Íconos de la app instalada (PWA), desde el símbolo de Pragma: fondo naranja a sangre y el símbolo blanco al centro.

    python scripts/iconos.py

Al abrir la app en Android se ven varias pantallas de inicio seguidas: unas dibujan el ícono enmascarable como
ícono adaptativo (Android lo amplía 1,5 veces: la capa mide 108 dp y se ve la zona central de 72 dp) y otra
dibuja el ícono normal tal cual. Con el mismo símbolo en los dos, el logo cambiaba de tamaño (medido en un video
del teléfono del dueño, 30 nov: 387 px, 255 px y otra vez 384 px; 255/387 = 1/1,5) y parecía «saltar».
Por eso el ícono normal lleva el símbolo 1,5 veces más grande (78 %) que el enmascarable (52 %): en pantalla
quedan del mismo tamaño. El fondo es el mismo naranja de la pantalla de inicio, así que el borde no se ve.
"""
from pathlib import Path

from PIL import Image

RAIZ = Path(__file__).resolve().parent.parent
NARANJA = (240, 54, 10, 255)  # #f0360a, el acento de la marca
PROPORCION_MASCARA = 0.52
# Si cambian los íconos, sube la versión del nombre (y en app/manifest.ts): así ningún caché sirve los viejos.
VERSION = 'v5'
PROPORCION_NORMAL = PROPORCION_MASCARA * 1.5

simbolo = Image.open(RAIZ / 'public/marca/pragma-simbolo.png').convert('RGBA')


def icono(lado: int, proporcion: float) -> Image.Image:
    fondo = Image.new('RGBA', (lado, lado), NARANJA)
    s = round(lado * proporcion)
    marca = simbolo.resize((s, s), Image.LANCZOS)
    fondo.alpha_composite(marca, ((lado - s) // 2, (lado - s) // 2))
    return fondo.convert('RGB')


for nombre, lado, proporcion in [
    (f'public/icons/icon-192-{VERSION}.png', 192, PROPORCION_NORMAL),
    (f'public/icons/icon-512-{VERSION}.png', 512, PROPORCION_NORMAL),
    (f'public/icons/maskable-512-{VERSION}.png', 512, PROPORCION_MASCARA),
]:
    icono(lado, proporcion).save(RAIZ / nombre, optimize=True)
print('íconos listos')
