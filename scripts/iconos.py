"""Íconos de la app instalada (PWA), desde el símbolo de Pragma: fondo naranja a sangre y el símbolo blanco al centro.

    python scripts/iconos.py

Todos los íconos usan la MISMA proporción del símbolo (52 % del lado, dentro de la zona segura de los íconos
«maskable»). Antes el ícono normal tenía el símbolo más grande y esquinas redondeadas transparentes, y el
enmascarable lo tenía más chico: al abrir la app en Android se veían dos pantallas de inicio seguidas con el
logo de distinto tamaño, y parecía que «saltaba».
"""
from pathlib import Path

from PIL import Image

RAIZ = Path(__file__).resolve().parent.parent
NARANJA = (240, 54, 10, 255)  # #f0360a, el acento de la marca
PROPORCION = 0.52

simbolo = Image.open(RAIZ / 'public/marca/pragma-simbolo.png').convert('RGBA')


def icono(lado: int) -> Image.Image:
    fondo = Image.new('RGBA', (lado, lado), NARANJA)
    s = round(lado * PROPORCION)
    marca = simbolo.resize((s, s), Image.LANCZOS)
    fondo.alpha_composite(marca, ((lado - s) // 2, (lado - s) // 2))
    return fondo.convert('RGB')


for nombre, lado in [('public/icons/icon-192.png', 192), ('public/icons/icon-512.png', 512), ('public/icons/maskable-512.png', 512)]:
    icono(lado).save(RAIZ / nombre, optimize=True)
print('íconos listos')
