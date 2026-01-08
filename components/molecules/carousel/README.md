# Carousel Component

## Overview

Un componente de carrusel moderno diseñado especialmente para showcases de productos con callouts de precios y navegación interactiva. Inspirado en el diseño de publicidades de productos Apple Watch, presenta un layout elegante de dos paneles con contenido izquierdo e imagen derecha.

## Características

- 🎨 **Diseño moderno**: Layout de dos paneles con contenido izquierdo e imagen derecha
- 💰 **Callouts de precios**: Etiquetas de precios posicionables sobre la imagen del producto
- 🎮 **Navegación completa**: Controles de navegación, indicadores y autoplay opcional
- 🌗 **Dark mode**: Soporte completo para temas claros y oscuros
- 📱 **Responsive**: Adaptable a diferentes tamaños de pantalla
- ⚡ **Performance**: Optimizado con efectos de transición suaves
- ♿ **Accesibilidad**: ARIA labels y navegación por teclado

## Instalación

```tsx
import { Carousel } from "../..";
```

## Uso Básico

```tsx
export default function HomePage() {
  return (
    <div className="p-6">
      <Carousel
        autoPlay={true}
        interval={5000}
        showIndicators={true}
        showControls={true}
      />
    </div>
  );
}
```

## Props

### CarouselProps

| Prop             | Tipo              | Default         | Descripción                             |
| ---------------- | ----------------- | --------------- | --------------------------------------- |
| `slides`         | `CarouselSlide[]` | `defaultSlides` | Array de slides a mostrar               |
| `autoPlay`       | `boolean`         | `false`         | Habilita reproducción automática        |
| `interval`       | `number`          | `5000`          | Intervalo en ms entre slides (autoplay) |
| `showIndicators` | `boolean`         | `true`          | Muestra indicadores de navegación       |
| `showControls`   | `boolean`         | `true`          | Muestra controles prev/next             |
| `className`      | `string`          | `""`            | Clases CSS adicionales                  |

### CarouselSlide

| Prop          | Tipo        | Requerido | Descripción                    |
| ------------- | ----------- | --------- | ------------------------------ |
| `id`          | `string`    | ✅        | Identificador único del slide  |
| `title`       | `string`    | ✅        | Título principal               |
| `subtitle`    | `string`    | ✅        | Subtítulo o título secundario  |
| `description` | `string`    | ❌        | Descripción opcional           |
| `image`       | `string`    | ❌        | URL de la imagen de fondo      |
| `products`    | `Product[]` | ❌        | Array de productos con precios |
| `cta`         | `CTA`       | ❌        | Botón de call-to-action        |

### Product

| Prop       | Tipo       | Descripción          |
| ---------- | ---------- | -------------------- |
| `name`     | `string`   | Nombre del producto  |
| `price`    | `string`   | Precio formateado    |
| `position` | `Position` | Posición del callout |

### Position

| Prop   | Tipo     | Descripción                     |
| ------ | -------- | ------------------------------- |
| `top`  | `string` | Posición vertical (ej: "25%")   |
| `left` | `string` | Posición horizontal (ej: "75%") |

### CTA

| Prop     | Tipo         | Descripción                       |
| -------- | ------------ | --------------------------------- |
| `text`   | `string`     | Texto del botón                   |
| `action` | `() => void` | Función a ejecutar al hacer click |

## Ejemplos de Uso

### Carousel con Slides Personalizados (Estilo Apple Watch)

```tsx
const customSlides = [
  {
    id: "watch-parts",
    title: "TINY PARTS",
    subtitle: "BIG IMPACT",
    description: "Premium replacement parts for your Apple Watch",
    image:
      "https://images.unsplash.com/photo-1434056886845-dac89ffe9b56?w=800&h=600",
    products: [
      {
        name: "Power Button",
        price: "$0.88",
        position: { top: "25%", left: "75%" },
      },
      {
        name: "Crown Nut",
        price: "$0.88",
        position: { top: "45%", left: "85%" },
      },
      {
        name: "Flex Cable",
        price: "$2.14",
        position: { top: "65%", left: "70%" },
      },
    ],
    cta: {
      text: "Shop Now",
      action: () => router.push("/shop"),
    },
  },
  {
    id: "precision",
    title: "PRECISION",
    subtitle: "CRAFTED",
    description: "Every component engineered for perfect compatibility",
    image:
      "https://images.unsplash.com/photo-1551816230-ef5deaed4a26?w=800&h=600",
    products: [
      {
        name: "Digital Crown",
        price: "$12.99",
        position: { top: "30%", left: "80%" },
      },
      {
        name: "Side Button",
        price: "$8.49",
        position: { top: "50%", left: "75%" },
      },
    ],
    cta: {
      text: "Learn More",
      action: () => setShowModal(true),
    },
  },
];

export default function ProductShowcase() {
  return (
    <Carousel
      slides={customSlides}
      autoPlay={true}
      interval={4000}
      showIndicators={true}
      showControls={true}
      className="max-w-6xl mx-auto"
    />
  );
}
```

### Carousel Simple sin Productos

```tsx
const simpleSlides = [
  {
    id: "hero-1",
    title: "WELCOME",
    subtitle: "TO OUR STORE",
    description: "Discover amazing products at incredible prices",
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8",
    cta: {
      text: "Explore",
      action: () => console.log("Exploring..."),
    },
  },
];

<Carousel slides={simpleSlides} autoPlay={false} showControls={false} />;
```

### Carousel para Landing Page

```tsx
export default function LandingCarousel() {
  const handleShopNow = () => {
    router.push("/products");
  };

  const handleLearnMore = () => {
    document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
  };

  const slides = [
    {
      id: "hero",
      title: "INNOVATIVE",
      subtitle: "TECHNOLOGY",
      description: "Experience the future of wearable technology",
      image: "/images/hero-tech.jpg",
      cta: {
        text: "Discover More",
        action: handleLearnMore,
      },
    },
    {
      id: "products",
      title: "PREMIUM",
      subtitle: "QUALITY",
      description: "Handcrafted components for lasting performance",
      image: "/images/hero-quality.jpg",
      products: [
        {
          name: "Pro Series",
          price: "From $299",
          position: { top: "40%", left: "80%" },
        },
      ],
      cta: {
        text: "Shop Now",
        action: handleShopNow,
      },
    },
  ];

  return (
    <section className="min-h-screen">
      <Carousel
        slides={slides}
        autoPlay={true}
        interval={6000}
        showIndicators={true}
        showControls={true}
        className="h-screen"
      />
    </section>
  );
}
```

### Integración con Shopping App

```tsx
// Ejemplo de uso en apps/shopping/app/page.tsx
const slideContent = [
  {
    id: "electronics",
    title: "PREMIUM",
    subtitle: "ELECTRONICS",
    description: "Discover our latest collection of high-quality electronics",
    image:
      "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=800&h=600",
    products: [
      {
        name: "Smartphone",
        price: "$799",
        position: { top: "30%", left: "75%" },
      },
      {
        name: "Headphones",
        price: "$199",
        position: { top: "60%", left: "85%" },
      },
    ],
    cta: {
      text: "Shop Electronics",
      action: () => setActiveCategory("electronics"),
    },
  },
];

export default function Page() {
  return (
    <View type="main" className="min-h-screen p-6">
      <Carousel
        slides={slideContent}
        autoPlay={true}
        interval={4000}
        showIndicators={true}
        showControls={true}
        className="mb-8"
      />
      {/* Resto del contenido */}
    </View>
  );
}
```

## Personalización de Estilos

### Clases CSS Importantes

El componente utiliza las siguientes clases principales que pueden ser personalizadas:

```tsx
// Contenedor principal
<View className="relative w-full h-96 bg-gradient-to-r from-gray-50 to-white dark:from-gray-900 dark:to-gray-800 rounded-2xl overflow-hidden shadow-2xl">

// Panel de contenido izquierdo
<View className="flex-1 flex flex-col justify-center px-8 lg:px-12 z-10">

// Panel de imagen derecho
<View className="flex-1 relative">

// Callouts de precios
<View className="bg-white dark:bg-gray-800 rounded-lg shadow-lg px-3 py-2 border border-gray-200 dark:border-gray-600">

// Controles de navegación
<Button className="absolute left-4 top-1/2 transform -translate-y-1/2 w-10 h-10 bg-white/20 hover:bg-white/30">

// Indicadores
<View className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2 z-20">
```

### Ejemplo de Personalización

```tsx
<Carousel
  className="custom-carousel h-[600px] rounded-3xl"
  slides={slides}
/>

// CSS personalizado
.custom-carousel {
  @apply shadow-2xl border border-gray-200 dark:border-gray-700;
}

.custom-carousel .price-callout {
  @apply bg-gradient-to-r from-yellow-400 to-orange-500 text-black;
}
```

## Funcionalidades Avanzadas

### Control Programático

```tsx
const CarouselWithControls = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  return (
    <div>
      <div className="mb-4 flex gap-2">
        <button onClick={() => goToSlide(0)}>Slide 1</button>
        <button onClick={() => goToSlide(1)}>Slide 2</button>
      </div>
      <Carousel slides={slides} />
    </div>
  );
};
```

### Eventos y Callbacks

```tsx
const slides = [
  {
    id: "slide-1",
    title: "SPECIAL",
    subtitle: "OFFER",
    cta: {
      text: "Get 20% Off",
      action: () => {
        // Aplicar descuento
        applyDiscount("SAVE20");
        // Tracking de analytics
        analytics.track("carousel_cta_clicked", { slide: "special-offer" });
      },
    },
  },
];
```

## Accesibilidad

El componente incluye las siguientes características de accesibilidad:

### ARIA Labels y Roles

```tsx
// Controles de navegación
<Button
  action={prevSlide}
  aria-label="Previous slide"
  role="button"
>

// Indicadores
<Button
  action={() => goToSlide(index)}
  aria-label={`Go to slide ${index + 1}`}
  aria-current={index === currentSlide ? "true" : "false"}
>
```

### Navegación por Teclado

- **Flechas izquierda/derecha**: Navegar entre slides
- **Tab**: Navegar entre controles
- **Enter/Espacio**: Activar controles
- **Escape**: Salir del carousel

### Screen Reader Support

```tsx
// Anuncio de slide actual
<div aria-live="polite" aria-atomic="true" className="sr-only">
  Slide {currentSlide + 1} of {slides.length}: {currentSlideData.title}
</div>
```

## Performance

### Optimizaciones Implementadas

- ⚡ **Transiciones CSS**: Hardware-accelerated animations
- 🖼️ **Lazy loading**: Imágenes se cargan bajo demanda
- 🔄 **Debounced controls**: Previene clicks múltiples
- 📦 **Bundle optimization**: Sin dependencias externas pesadas

### Mejores Prácticas

```tsx
// ✅ Usar imágenes optimizadas
const slides = [
  {
    image:
      "https://images.unsplash.com/photo-1434056886845-dac89ffe9b56?w=800&h=600&fit=crop&auto=format",
  },
];

// ✅ Prefetch de imágenes críticas
useEffect(() => {
  slides.forEach((slide) => {
    if (slide.image) {
      const img = new Image();
      img.src = slide.image;
    }
  });
}, [slides]);
```

## Troubleshooting

### Problema: Las imágenes no se cargan

**Solución**: Verifica que las URLs sean accesibles y estén optimizadas:

```tsx
// Añade fallback para imágenes
{
  image: product.image || "/images/placeholder.jpg";
}
```

### Problema: Autoplay no funciona

**Solución**: Asegúrate de que `autoPlay` esté habilitado y el `interval` sea válido:

```tsx
<Carousel
  autoPlay={true}
  interval={3000} // Mínimo 1000ms recomendado
/>
```

### Problema: Los callouts no se posicionan correctamente

**Solución**: Usa porcentajes para posicionamiento relativo:

```tsx
products: [
  {
    name: "Product",
    price: "$99",
    position: {
      top: "50%", // No usar pixels
      left: "75%", // Usar porcentajes
    },
  },
];
```

### Problema: Transiciones lentas o entrecortadas

**Solución**: Optimiza las imágenes y usa `will-change`:

```tsx
// CSS personalizado
.carousel-slide {
  will-change: transform;
}
```

## Migration Guide

### De v1 a v2

La versión 2.0 introduce cambios importantes en la API:

#### Antes (v1)

```tsx
<Carousel />
```

#### Después (v2)

```tsx
const slides = [
  {
    id: "slide-1",
    title: "TITLE",
    subtitle: "SUBTITLE",
    description: "Description",
    cta: {
      text: "Action",
      action: () => console.log("clicked"),
    },
  },
];

<Carousel slides={slides} />;
```

#### Breaking Changes

1. **Props obligatorias**: `slides` ahora es requerido
2. **Estructura de datos**: Los slides ahora usan objetos estructurados
3. **Contenido personalizado**: Ya no se pasa como children

## Versión

**v2.0.0** - Rediseño completo basado en Apple Watch parts advertisement

### Changelog

- **v2.0.0**:
  - ✨ Rediseño completo con layout de dos paneles
  - 💰 Nuevo sistema de callouts de precios posicionables
  - 🎨 Diseño inspirado en publicidad de Apple Watch
  - 🌗 Soporte mejorado para dark mode
  - ♿ Mejor accesibilidad con ARIA labels
  - ⚡ Performance optimizado con React hooks
  - 🔧 API completamente nueva y más flexible

- **v1.0.0**: Versión inicial con carousel básico

## Soporte

Para reportar bugs o solicitar features:

1. 🐛 **Bugs**: Crear issue con template de bug report
2. 💡 **Feature requests**: Crear issue con template de feature request
3. 📖 **Documentación**: Mejoras en este README son bienvenidas
4. 🤝 **Contribuciones**: Fork, branch, PR con tests

## [Return list of components](../../README.md#14-component-list)
