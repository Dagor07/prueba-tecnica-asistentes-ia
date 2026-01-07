# Asistentes de IA - Gestión Inteligente

Una aplicación moderna y elegante para gestionar asistentes de inteligencia artificial con persistencia local, validación inteligente y un entorno de entrenamiento interactivo.

## Descripción

**Asistentes de IA** es una aplicación web desarrollada con Next.js que permite crear, editar, eliminar y entrenar asistentes de IA personalizados. Cada asistente puede configurarse con diferentes idiomas, tonos de comunicación, longitudes de respuesta y reglas personalizadas. La aplicación incluye un chat simulado para probar las respuestas del asistente en tiempo real.

## Stack Tecnológico

- **Next.js 16.1.1** - Framework React con App Router
- **TypeScript 5** - Tipado estático para mayor seguridad
- **Tailwind CSS 4** - Estilos utilitarios, diseño responsive y transiciones dinámicas
- **Lucide React** - Iconos modernos y consistentes para mejorar accesibilidad visual
- **React 19.2.3** - Biblioteca UI con React Compiler
- **CSS Animations** - Animaciones personalizadas para efectos avanzados (fade-in, scale-up, shake, typing)

## Funcionalidades Clave

### CRUD Completo de Asistentes
- **Crear**: Modal de dos pasos con validación en tiempo real
- **Leer**: Vista en grid responsive con tarjetas animadas
- **Actualizar**: Edición inline con persistencia automática
- **Eliminar**: Confirmación antes de eliminar para evitar pérdidas accidentales

### Persistencia Local
- Almacenamiento automático en **LocalStorage** del navegador
- Los datos persisten entre sesiones sin necesidad de backend
- Inicialización automática con asistentes de ejemplo al primer uso

### Validación Inteligente
- **Validación de porcentajes**: La suma de longitudes de respuesta (cortas, medias, largas) debe ser exactamente **100%**
- Validación en tiempo real con mensajes de error claros
- Animación de "shake" para llamar la atención en errores críticos
- Validación de nombre mínimo de 3 caracteres

### Entorno de Entrenamiento Dinámico
- Página dedicada por asistente accesible mediante `/[id]`
- Editor de reglas con guardado automático en LocalStorage
- Vista de configuración del asistente (idioma, tono, audio)

### Simulación de Chat Realista
- Chat simulado con respuestas aleatorias de un pool predefinido
- **Latencia artificial de 1.5 segundos** para simular procesamiento de IA
- Indicador visual "El asistente está escribiendo..." durante el delay
- Scroll automático al final del chat cuando aparecen nuevos mensajes
- 10 respuestas diferentes seleccionadas aleatoriamente

### Visualización Dinámica de Datos
- **Barra de distribución segmentada**: Representación visual de los porcentajes de respuesta
  - Tres segmentos con colores neón distintivos (Cian, Violeta, Rosa)
  - Anchos calculados dinámicamente basados en los porcentajes guardados
  - Tooltips informativos al pasar el mouse sobre cada segmento
  - Leyenda de colores para facilitar la comprensión
- **Iconografía mejorada**: Uso de iconos de Lucide React (BarChart) para mejorar la accesibilidad visual

### Flexibilidad de Interfaz
- **Vista de Cuadrícula (Grid)**: Layout tradicional con tarjetas en grid responsive
  - 1 columna en móvil, 2 en tablet, 3 en desktop
  - Información completa apilada verticalmente
  - Ideal para explorar y comparar asistentes
- **Vista de Lista (Row)**: Layout horizontal optimizado
  - Icono a la izquierda, información central, acciones a la derecha
  - Permite ver más asistentes en menos espacio
  - Ideal para gestión rápida de múltiples asistentes
- **Transición suave**: Cambio fluido entre vistas con animaciones de 500ms
- **Persistencia de preferencia**: El modo de vista se mantiene durante la sesión

## Decisiones de Diseño

### Paleta Cyberpunk Pro
La aplicación utiliza una paleta de colores oscura y vibrante inspirada en el estilo Cyberpunk:

- **Fondo Principal**: `#0a0f1a` - Azul muy oscuro/negro azulado
- **Tarjetas**: `#161b2c` - Tono ligeramente más claro con bordes neón
- **Acentos Rosa**: `#f43f5e` - Para títulos importantes y acciones destacadas
- **Acentos Cian**: `#22d3ee` - Para botones de acción y elementos interactivos
- **Bordes Neón**: Translúcidos con efectos de brillo al hover

### Experiencia de Usuario (UX)

- **Animaciones Fluidas**: 
  - Efecto stagger en las tarjetas al cargar
  - Zoom y brillo al hover en las tarjetas
  - Transiciones suaves entre pasos del modal
  - Animaciones de entrada (fade-in, scale-up)
  - **Transiciones de vista**: Cambio fluido entre Grid y Lista (500ms) usando Tailwind CSS transitions

- **Feedback Visual**:
  - Estados de carga claros con spinners
  - Mensajes de éxito temporales (3 segundos)
  - Validación en tiempo real con colores distintivos
  - Indicadores de estado visuales
  - **Barra de distribución visual**: Representación gráfica inmediata de los porcentajes

- **Responsive Design**:
  - Grid adaptativo: 1 columna (móvil) → 2 columnas (tablet) → 3 columnas (desktop)
  - Vista de lista optimizada para pantallas grandes
  - Modal responsive con scroll interno cuando es necesario
  - Chat adaptativo con mensajes que se ajustan al ancho disponible

- **Enfoque Cyberpunk/Dark Pro**:
  - Paleta oscura con acentos neón para reducir fatiga visual
  - Animaciones de hover con efectos de brillo que proporcionan feedback táctil
  - Transiciones de vista suaves que mantienen al usuario orientado durante los cambios
  - Iconos de Lucide React que mejoran la accesibilidad y comprensión visual

## Instalación

### Prerrequisitos
- Node.js 18+ 
- npm o yarn

### Pasos

1. **Clonar el repositorio** (o descargar el proyecto)
   ```bash
   git clone <url-del-repositorio>
   cd prueba-funnelhot
   ```

2. **Instalar dependencias**
   ```bash
   npm install
   ```

3. **Ejecutar en modo desarrollo**
   ```bash
   npm run dev
   ```

4. **Abrir en el navegador**
   ```
   http://localhost:3000
   ```

### Scripts Disponibles

- `npm run dev` - Inicia el servidor de desarrollo
- `npm run build` - Construye la aplicación para producción
- `npm run start` - Inicia el servidor de producción
- `npm run lint` - Ejecuta el linter de código

## Estructura del Proyecto

```
prueba-funnelhot/
├── src/
│   ├── app/                    # Rutas de Next.js App Router
│   │   ├── [id]/              # Ruta dinámica para entrenamiento
│   │   │   └── page.tsx       # Página de entrenamiento del asistente
│   │   ├── globals.css        # Estilos globales y animaciones CSS
│   │   ├── layout.tsx         # Layout principal de la aplicación
│   │   └── page.tsx           # Página principal (listado de asistentes)
│   ├── components/            # Componentes reutilizables
│   │   └── AssistantModal.tsx # Modal de creación/edición (2 pasos)
│   ├── hooks/                 # Custom hooks de React
│   │   └── useAssistants.ts   # Hook para gestión de asistentes y LocalStorage
│   └── types/                 # Definiciones de TypeScript
│       └── assistant.ts       # Interfaces y tipos de datos
├── public/                    # Archivos estáticos
├── package.json               # Dependencias y scripts
└── README.md                  # Este archivo
```

### Descripción de Directorios

#### `/src/app`
Contiene las rutas de la aplicación usando el App Router de Next.js:
- `page.tsx`: Página principal con el listado de asistentes en formato grid
- `[id]/page.tsx`: Página dinámica para entrenar un asistente específico
- `globals.css`: Estilos globales, variables CSS y animaciones personalizadas
- `layout.tsx`: Layout base que envuelve todas las páginas

#### `/src/components`
Componentes React reutilizables:
- `AssistantModal.tsx`: Modal de dos pasos para crear/editar asistentes
  - Paso 1: Datos básicos (nombre, idioma, tono)
  - Paso 2: Configuración avanzada (porcentajes, audio, reglas)

#### `/src/hooks`
Custom hooks para lógica reutilizable:
- `useAssistants.ts`: Hook principal que gestiona:
  - Estado de los asistentes
  - Persistencia en LocalStorage
  - Operaciones CRUD (crear, leer, actualizar, eliminar)
  - Inicialización con datos de ejemplo

#### `/src/types`
Definiciones de tipos TypeScript:
- `assistant.ts`: Interfaces para `Assistant`, `Language`, `Tone`, `ResponseLength`

## Características Técnicas

### Persistencia de Datos
- **LocalStorage**: Almacenamiento local del navegador
- **Sincronización automática**: Los cambios se guardan inmediatamente
- **Inicialización inteligente**: Carga datos guardados o inicializa con ejemplos

### Validaciones
- **Porcentajes**: Suma exacta de 100% (validación crítica)
- **Nombre**: Mínimo 3 caracteres
- **Feedback visual**: Mensajes de error con animaciones

### Animaciones
- **CSS Animations**: Animaciones personalizadas en `globals.css`
  - fadeIn, scaleUp, slideInRight, slideInLeft, shake, typing, fadeInUp
- **Tailwind Transitions**: Transiciones suaves en elementos interactivos
  - Transición de 500ms para cambio entre vistas Grid/Lista
  - Transiciones de 300ms para efectos hover
- **Stagger Effect**: Entrada escalonada de tarjetas (0.1s de retraso por tarjeta)
- **Hover Effects**: Zoom, sombras y brillos al pasar el mouse
  - Scale-up en tarjetas (105% en grid, 102% en lista)
  - Efectos de brillo neón con sombras coloreadas

### Visualización de Datos
- **Barra de Distribución Segmentada**:
  - Cálculo dinámico de anchos basado en porcentajes: `style={{ width: 'X%' }}`
  - Tres segmentos con gradientes neón (Cian, Violeta, Rosa)
  - Tooltips informativos en cada segmento
  - Leyenda de colores para referencia rápida
- **Renderizado Condicional**:
  - Estado `viewMode` controla el layout completo
  - Dos estructuras HTML diferentes para Grid y Lista
  - Transición suave entre modos sin recargar datos

## Uso

1. **Crear un Asistente**:
   - Haz clic en "Crear Asistente" (botón rosa con icono de cohete)
   - Completa el Paso 1: nombre, idioma y tono
   - Completa el Paso 2: porcentajes (deben sumar 100%), audio y reglas
   - Guarda el asistente

2. **Editar un Asistente**:
   - Haz clic en "Editar" en la tarjeta del asistente
   - Modifica los campos necesarios
   - Guarda los cambios

3. **Entrenar un Asistente**:
   - Haz clic en "Entrenar" en la tarjeta del asistente
   - Edita las reglas en el panel izquierdo
   - Prueba el chat en el panel derecho
   - Guarda las reglas cuando termines

4. **Eliminar un Asistente**:
   - Haz clic en "Eliminar" en la tarjeta
   - Confirma la eliminación

5. **Cambiar Vista de Visualización**:
   - Usa los iconos de cuadrícula (LayoutGrid) o lista (List) junto al botón "Crear Asistente"
   - **Vista Grid**: Ideal para explorar y comparar asistentes con toda la información visible
   - **Vista Lista**: Optimizada para gestionar rápidamente múltiples asistentes
   - La preferencia de vista se mantiene durante toda la sesión
   - La transición entre vistas es suave y no interrumpe la experiencia del usuario

## Futuras Mejoras

- [ ] Integración con API de IA real para respuestas dinámicas
- [ ] Exportar/importar asistentes como JSON
- [ ] Historial de conversaciones
- [ ] Temas personalizables
- [ ] Modo oscuro/claro alternativo
- [ ] Búsqueda y filtrado de asistentes

## Decisiones Técnicas

Elegí Next.js 15 por su manejo eficiente de rutas y LocalStorage para asegurar la persistencia sin necesidad de una base de datos externa, priorizando la velocidad de carga.

## Prioridades

Prioricé la validación de lógica de negocio (suma del 100%) y el feedback visual del chat sobre otras funciones menos críticas como la integración real con una API de IA

## >Tiempo

Aproximadamente 4-6 horas de desarrollo enfocado en pulir detalles de UX y arquitectura de componentes

## Desarrollo

Desarrollado usando Next.js y TypeScript.

---

**Versión**: 0.1.0  
**Última actualización**: 2026
