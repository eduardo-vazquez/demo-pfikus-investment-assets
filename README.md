# Demo Pfikus: Investment Assets

Réplica local de la interfaz de gestión de inversiones de Pfikus para portfolio. Incluye datos ficticios, fotos locales y navegación entre el resumen, los inmuebles y sus fichas.

## Desarrollo

```sh
npm install
npm run dev
```

## Build

```sh
npm run build
npm run preview
```

## Alcance de la réplica

- Los datos y las imágenes son una copia estática de muestras ficticias; no se conecta a la base de datos, servicios de producción ni almacenamiento remoto.
- Las altas hechas desde la interfaz son temporales y solo viven en la sesión del navegador.
- La extracción automática de documentos no está conectada en esta versión.
