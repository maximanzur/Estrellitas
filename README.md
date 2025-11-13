# 🏆 Tarjeta Premier - Resultados del Sorteo Diario

Página web estática y *responsive* diseñada para mostrar los resultados de los sorteos diarios de Tarjeta Premier.

## ✨ Características Principales

* **Publicación Controlada:** Muestra solo los resultados de sorteos hasta el día actual, evitando la publicación anticipada debido a problemas de zona horaria.
* **Visualización Móvil:** Diseño adaptado con **Flexbox** para asegurar que los números del sorteo se visualicen correctamente en una sola fila en dispositivos móviles.
* **Contenido Dinámico:** La tabla de resultados se genera completamente con JavaScript a partir del archivo `sorteos.json`.
* **Actualización de Títulos:** El título principal (`<h1>`) y la pestaña del navegador (`<title>`) se actualizan automáticamente con el mes y año de los resultados.

## 🛠️ Estructura del Proyecto

* `index.html`: Estructura principal de la página.
* `style.css`: Estilos, incluyendo la implementación de la fuente 'Lato' y la mejora visual tipo 'Tarjeta'.
* `script.js`: Lógica de filtrado de fecha, ordenamiento y generación dinámica de la tabla.
* `sorteos.json`: Base de datos de los resultados de cada mes.

## 💾 Mantenimiento del Archivo

**¡IMPORTANTE!** Este proyecto requiere la actualización manual del archivo `sorteos.json` al inicio de cada nuevo mes, manteniendo siempre ese mismo nombre de archivo.

# Instrucciones de Mantenimiento - Página de Sorteos

Este documento describe el procedimiento obligatorio para mantener la página de resultados de sorteos actualizada.

## 1. Actualización de Sorteos (Obligatorio)

La página web está diseñada para leer un archivo específico que contiene los números de los sorteos.

Para que la página muestre los resultados del mes en curso, **el archivo de sorteos debe ser reemplazado manualmente al inicio de cada nuevo mes.**

## 2. Requisitos del Archivo

Para que el sistema funcione, el archivo debe cumplir OBLIGATORIAMENTE con las siguientes dos condiciones:

### A. Nombre del Archivo

El archivo DEBE llamarse exactamente:
**`sorteos.json`**

Cualquier otro nombre (como `sorteos_noviembre.json` o `sorteos (2).json`) hará que la página deje de funcionar y no muestre ningún resultado.

### B. Ubicación

El archivo `sorteos.json` debe estar en la misma carpeta (directorio raíz) que el archivo `index.html`.

### C. Formato del Contenido

El archivo `sorteos.json` debe mantener la misma estructura interna: una lista de objetos, donde cada objeto tiene:
- `fecha` (en formato "YYYY-MM-DD")
- `numeros` (una lista de 4 números)

**Ejemplo de formato:**
```json
[
  {
    "fecha":"2025-11-01",
    "numeros":[ 7, 33, 60, 83 ]
  },
  {
    "fecha":"2025-11-02",
    "numeros":[ 19, 44, 70, 93 ]
  }
]