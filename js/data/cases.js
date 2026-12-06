export const caseLabels = {
  summary: { es: 'caso técnico', en: 'engineering case study' },
  design: { es: 'problema y diseño', en: 'problem and design' },
  evidence: { es: 'mi contribución y evidencia', en: 'my contribution and evidence' },
  next: { es: 'límite y próximo paso', en: 'limitation and next step' },
};

export const cases = {
  girasol: {
    design: {
      es: 'Separé las reglas de UV, salud y juego de las pantallas del reloj. Un modelo compartido pasa una instantánea al widget.',
      en: 'I separated UV, health and game rules from the watch screens. A shared model passes a snapshot to the widget.',
    },
    evidence: {
      es: 'Construí la app watchOS y sus módulos Swift. El paquete pasó 88 pruebas locales en macOS.',
      en: 'I built the watchOS app and its Swift modules. The package passed 88 local tests on macOS.',
    },
    next: {
      es: 'Las pruebas del paquete cubren la lógica. Sigue validar VoiceOver, sincronización y batería en un Apple Watch físico.',
      en: 'Package tests cover the logic. VoiceOver, synchronization and battery usage still need validation on a physical Apple Watch.',
    },
  },
  'claude-pet': {
    design: {
      es: 'Las sesiones de agentes son difíciles de leer de reojo. Los hooks traducen eventos a estados que la mascota de escritorio puede mostrar.',
      en: 'Agent sessions are hard to read at a glance. Hooks translate events into states the desktop companion can display.',
    },
    evidence: {
      es: 'Construí la mascota en Swift y mantengo el cliente de Windows. Los releases y los scripts de integración permiten revisar la distribución y el flujo de eventos.',
      en: 'I built the Swift companion and maintain the Windows client. Releases and integration scripts provide evidence for distribution and the event flow.',
    },
    next: {
      es: 'Cada cliente de agente puede cambiar su contrato de hooks. Sigue automatizar la verificación de compatibilidad de cada integración.',
      en: 'Agent clients can change their hook contracts. The next step is automated compatibility checks for each integration.',
    },
  },
  'geode-transfer': {
    design: {
      es: 'Mover partidas y mods de Geode entre dispositivos exige copiar su contenedor. La interfaz SwiftUI y el CLI de Python usan devicectl y un manifiesto de respaldo.',
      en: 'Moving Geode saves and mods between devices requires copying app-container data. The SwiftUI interface and Python CLI use devicectl and a backup manifest.',
    },
    evidence: {
      es: 'Implementé respaldo, restauración y verificación. El repositorio documenta una restauración de partidas probada en dispositivos físicos.',
      en: 'I implemented backup, restore and verification. The repository documents a save restore tested on physical devices.',
    },
    next: {
      es: 'La restauración verificada en hardware cubrió partidas. Sigue probar ida y vuelta todas las categorías y documentar la recuperación ante una desconexión.',
      en: 'The hardware-verified restore covered saves. The next step is a round trip for every category and documented recovery after disconnects.',
    },
  },
  lumora: {
    design: {
      es: 'Editar un video de letras exige sincronizar texto, audio y efectos. El render web comparte el proyecto con un puente macOS para captura de audio.',
      en: 'Lyric-video editing requires synchronized text, audio and effects. The web renderer shares the project with a macOS audio-capture bridge.',
    },
    evidence: {
      es: 'Construí el editor y sus herramientas de audio. La demo web permite inspeccionar la edición y el repositorio incluye pruebas del puente.',
      en: 'I built the editor and its audio tools. The web demo shows the editing workflow and the repository contains bridge tests.',
    },
    next: {
      es: 'La captura nativa depende de macOS y sus permisos. Sigue validar una exportación de inicio a fin en una instalación limpia.',
      en: 'Native capture depends on macOS and its permissions. The next step is validating an export from start to finish on a clean installation.',
    },
  },
  anden: {
    design: {
      es: 'Un boleto interlocal debe seguir disponible sin señal. El cliente móvil conserva el boleto y PostgreSQL coordina la reserva; el reloj tiene su propio cliente.',
      en: 'An intercity ticket must stay available offline. The mobile client stores the ticket, PostgreSQL coordinates booking, and the watch has its own client.',
    },
    evidence: {
      es: 'Construí el cliente, los contratos de datos y el flujo de boletos. Las migraciones, los esquemas y las pruebas de la API están en el monorepo.',
      en: 'I built the client, data contracts and ticket flow. Migrations, schemas and API tests are available in the monorepo.',
    },
    next: {
      es: 'El siguiente paso es un piloto con una cooperativa que pruebe reserva y validación sin señal a lo largo de una ruta real.',
      en: 'The next step is a pilot with one operator to test booking and offline validation along a real route.',
    },
  },
  'frutiger-aero-islands': {
    design: {
      es: 'El editor de islas y el mapa de visitas tienen exigencias distintas. PixiJS dibuja la isla, Three.js el planeta y Supabase guarda el estado compartido.',
      en: 'The island editor and visitor map have different rendering needs. PixiJS draws islands, Three.js renders the planet, and Supabase stores shared state.',
    },
    evidence: {
      es: 'Construí el editor y la exploración comunitaria. La demo publicada permite inspeccionar ambos flujos y la suite cubre edición y persistencia.',
      en: 'I built the editor and community exploration. The live demo shows both flows and the suite covers editing and persistence.',
    },
    next: {
      es: 'Sigue medir el costo de escena en teléfonos de gama media y comprobar los permisos de publicación con cuentas independientes.',
      en: 'The next step is measuring scene cost on mid-range phones and checking publishing permissions with independent accounts.',
    },
  },
};
