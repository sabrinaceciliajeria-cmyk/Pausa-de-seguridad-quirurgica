# Pausa de seguridad quirúrgica inteligente

Checklist interactivo de seguridad quirúrgica, guiado por etapas (**Entrada**, **Pausa quirúrgica** y **Salida**), que previene omisiones mediante **bloqueos suaves**: advertencias claras que impiden avanzar hasta que el equipo confirma de forma explícita un punto crítico. Actualmente es una aplicación **solo frontend**, con datos simulados; el backend en Spring Boot está planificado como actualización futura.

![Estado](https://img.shields.io/badge/estado-en_desarrollo-orange)
![Alcance](https://img.shields.io/badge/alcance-solo_frontend-informational)
![Node](https://img.shields.io/badge/node-%E2%89%A520.19-339933?logo=nodedotjs&logoColor=white)
![Datos](https://img.shields.io/badge/datos-100%25_ficticios-blue)

> [!WARNING]
> **Demostración con fines educativos y de portfolio. No es un dispositivo médico.**
> No debe utilizarse en entornos clínicos reales ni sustituye los protocolos de seguridad de ninguna institución. Todos los datos del proyecto son **ficticios**: no se emplean ni se almacenan datos reales de pacientes.

## Tabla de contenidos

- [Resumen](#resumen)
- [Problema y objetivo](#problema-y-objetivo)
- [Alcance](#alcance)
- [Bloqueos suaves](#bloqueos-suaves)
- [Interfaces previstas](#interfaces-previstas)
- [Decisiones de diseño](#decisiones-de-diseño)
- [Arquitectura](#arquitectura)
- [Stack tecnológico](#stack-tecnológico)
- [Hoja de ruta](#hoja-de-ruta)
- [Cómo ejecutarlo en local](#cómo-ejecutarlo-en-local)
- [Calidad y convenciones](#calidad-y-convenciones)
- [Limitaciones](#limitaciones)
- [Autoría](#autoría)
- [Licencia](#licencia)

## Resumen

|                        |                                                             |
| ---------------------- | ----------------------------------------------------------- |
| **Tipo de proyecto**   | Aplicación web de demostración, solo frontend               |
| **Dominio**            | Seguridad del paciente en pabellón quirúrgico               |
| **Etapas del flujo**   | Entrada · Pausa quirúrgica · Salida                         |
| **Mecanismo central**  | Bloqueos suaves con confirmación explícita                  |
| **Datos**              | Simulados y ficticios (sin backend por ahora)               |
| **Evolución prevista** | Backend en Spring Boot en una actualización futura (Hito 2) |
| **Estado**             | En desarrollo: Hito 1, Fase 0 completada, Fase 1 en curso   |

## Problema y objetivo

En pabellón, muchos eventos evitables no se deben a falta de conocimiento, sino a **omisiones en momentos críticos**: una alergia no verificada, un lado equivocado, una profilaxis antibiótica no confirmada o un conteo de material incompleto. Las listas de verificación de seguridad quirúrgica existen para cerrar esa brecha.

**Objetivo:** explorar cómo una interfaz bien diseñada puede reforzar esos puntos críticos, haciendo que la verificación sea un paso que no se omite por inercia, y hacerlo con una arquitectura que permita sustituir los datos simulados por una API real sin reescribir la interfaz.

El diseño se inspira en la estructura de las listas de verificación de seguridad quirúrgica reconocidas (entrada, pausa y salida). **No es una implementación oficial de ninguna de ellas.**

## Alcance

**Incluido en el Hito 1 (frontend)**

- Flujo guiado por tres etapas con navegación entre ellas.
- Cuatro bloqueos suaves sobre los puntos críticos definidos.
- Capa de servicio que aísla el acceso a datos.
- Datos simulados y ficticios de un caso quirúrgico de ejemplo.
- Accesibilidad como requisito de diseño.

**Fuera del alcance actual (Hito 1)**

- Backend, base de datos y persistencia: **planificados para una actualización futura** con Spring Boot (Hito 2).
- Autenticación, roles y registro de auditoría.
- Integración con sistemas clínicos.

## Bloqueos suaves

Un **bloqueo suave** es una advertencia visible que impide avanzar hasta que alguien confirma de forma consciente. No es un bloqueo duro: no limita la decisión clínica, solo evita que el avance ocurra por descuido.

| Bloqueo                | Etapa prevista   | Qué exige confirmar                                                     |
| ---------------------- | ---------------- | ----------------------------------------------------------------------- |
| Alergias declaradas    | Entrada          | Que las alergias del paciente estén revisadas                           |
| Lateralidad            | Pausa quirúrgica | Que el lado a intervenir (izquierdo o derecho) coincida entre el equipo |
| Profilaxis antibiótica | Pausa quirúrgica | Que la profilaxis esté confirmada                                       |
| Conteo final           | Salida           | Que el recuento de gasas y compresas esté cerrado                       |

La asignación de etapas es la prevista en el diseño y puede ajustarse durante la Fase 3.

## Interfaces previstas

> Especificación de diseño definida en la Fase 1. Las pantallas se implementan en las Fases 2 y 3.

Estructura general de la pantalla:

```text
┌──────────────────────────────────────────────────────────┐
│ ⚠ Demostración · datos ficticios · no es dispositivo médico │  ← banner fijo
├──────────────────────────────────────────────────────────┤
│ Pausa de seguridad quirúrgica                              │  ← cabecera
│ [● Entrada] ──── [○ Pausa quirúrgica] ──── [○ Salida]      │  ← indicador de etapas
├───────────────────────┬──────────────────────────────────┤
│ Resumen del caso      │  Checklist de la etapa actual      │
│ (datos ficticios)     │  ☐ Ítem                            │
│                       │  ☐ Ítem crítico (bloqueo suave)    │
├───────────────────────┴──────────────────────────────────┤
│ [← Anterior]                              [Continuar →]    │  ← navegación
└──────────────────────────────────────────────────────────┘
```

| #   | Interfaz                     | Contenido                                                             | Fase  |
| --- | ---------------------------- | --------------------------------------------------------------------- | ----- |
| 1   | **Banner de demostración**   | Aviso permanente: datos ficticios y no es dispositivo médico          | 2     |
| 2   | **Indicador de etapas**      | Las tres etapas, la actual resaltada y las completadas marcadas       | 2     |
| 3   | **Resumen del caso**         | Datos ficticios: identificador, procedimiento, lado previsto y equipo | 2     |
| 4   | **Vista Entrada**            | Checklist de la primera etapa, con el bloqueo de alergias             | 2 y 3 |
| 5   | **Vista Pausa quirúrgica**   | Checklist con los bloqueos de lateralidad y profilaxis antibiótica    | 2 y 3 |
| 6   | **Vista Salida**             | Checklist con el bloqueo del conteo final                             | 2 y 3 |
| 7   | **Diálogo de bloqueo suave** | Advertencia que explica qué falta y exige confirmación explícita      | 3     |
| 8   | **Pantalla de cierre**       | Resumen de lo confirmado en las tres etapas                           | 2 y 3 |
| 9   | **Estados de carga y error** | Qué se muestra mientras llegan los datos o si fallan                  | 4 y 5 |

### Contenido previsto por etapa

Los ítems exactos se fijan en el modelo de datos (Fase 1).

| Etapa                | Ítems previstos                                                                                      | Bloqueo suave                        |
| -------------------- | ---------------------------------------------------------------------------------------------------- | ------------------------------------ |
| **Entrada**          | Identidad y procedimiento confirmados, consentimiento, sitio marcado, alergias                       | Alergias declaradas                  |
| **Pausa quirúrgica** | Presentación del equipo, paciente, procedimiento y lado, antibiótico, imágenes disponibles           | Lateralidad y profilaxis antibiótica |
| **Salida**           | Procedimiento registrado, recuento de instrumental, muestras rotuladas, indicaciones de recuperación | Conteo final de gasas y compresas    |

### Comportamiento de un bloqueo suave

Al pulsar **Continuar** con un ítem crítico sin confirmar, aparece el diálogo de bloqueo, que:

1. **Indica qué falta**, por ejemplo "Alergias no confirmadas".
2. **Explica por qué importa**, en una frase.
3. **Exige una acción explícita** para continuar.
4. **Permite volver** a revisar sin perder lo ya marcado.

| Bloqueo      | Acción que exige                                                                 |
| ------------ | -------------------------------------------------------------------------------- |
| Alergias     | Revisar la lista (o marcar "sin alergias conocidas") y confirmar                 |
| Lateralidad  | Elegir izquierda o derecha y confirmar que coincide con lo previsto              |
| Profilaxis   | Confirmar que fue administrada o registrar que no corresponde                    |
| Conteo final | Ingresar el conteo de gasas y compresas y advertir si no coincide con el inicial |

El detalle de cada acción se define en la Fase 3.

## Decisiones de diseño

| Decisión                              | Motivo                                                                                                                                    |
| ------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| **Bloqueo suave, no duro**            | Un bloqueo absoluto frena el trabajo ante falsos positivos y termina evadiéndose. La confirmación explícita mantiene la fricción justa.   |
| **Flujo lineal por etapas**           | Replica el orden real del proceso y reduce la carga cognitiva: en cada momento hay una sola tarea.                                        |
| **Advertencias que explican**         | Cada bloqueo indica qué falta y por qué importa, en lugar de deshabilitar un botón sin contexto.                                          |
| **Frontend primero, backend después** | Permite validar el flujo y la experiencia de uso antes de invertir en infraestructura. El backend se añade después sin tocar la interfaz. |
| **Capa de servicio desde el inicio**  | Aísla el origen de los datos: pasar de datos simulados a una API implica cambiar un solo módulo.                                          |
| **Datos exclusivamente ficticios**    | Elimina el riesgo de manejar información de pacientes en un repositorio público.                                                          |
| **TypeScript estricto**               | El modelo de dominio (etapas, ítems, bloqueos) se valida en compilación y no en ejecución.                                                |
| **Diseñar antes de programar**        | Las interfaces se especifican primero y de ellas se derivan los tipos, para evitar rehacer el modelo al maquetar.                         |

## Arquitectura

La interfaz no conoce el origen de los datos. Los componentes piden información a la capa de servicio, y solo esta sabe de dónde procede.

```mermaid
flowchart LR
    UI["Interfaz<br/>(components, hooks)"] --> SVC["Capa de servicio<br/>(services)"]
    SVC --> MOCK["Datos simulados<br/>(data) · Hito 1"]
    SVC -.-> API["API Spring Boot<br/>Hito 2 · futuro"]
```

**Regla de dependencia:** `components` y `hooks` solo importan desde `services` y `types`. Ninguno importa desde `data`.

```
src/
├── components/   # Piezas visuales reutilizables
├── hooks/        # Lógica de React reutilizable (p. ej., avance por etapas)
├── services/     # Capa de servicio: único punto de acceso a datos
├── data/         # Datos simulados y ficticios
└── types/        # Tipos del dominio en TypeScript
```

**Contrato previsto de la capa de servicio** (intención de diseño; se implementa en la Fase 4):

```ts
// Todo acceso a datos pasa por una interfaz. La implementación del Hito 1 lee datos
// simulados; la del Hito 2 llamará a una API sin cambiar a quien la consume.
interface ChecklistService {
  // Devuelve el caso quirúrgico ficticio con sus etapas e ítems.
  getCase(caseId: string): Promise<SurgicalCase>;
}
```

## Stack tecnológico

| Herramienta      | Uso                                              | Hito       |
| ---------------- | ------------------------------------------------ | ---------- |
| **React**        | Construcción de la interfaz mediante componentes | 1          |
| **TypeScript**   | Tipado estático del modelo de dominio            | 1          |
| **Tailwind CSS** | Estilos mediante clases utilitarias              | 1          |
| **Vite**         | Servidor de desarrollo y construcción            | 1          |
| **ESLint**       | Análisis estático del código                     | 1          |
| **pnpm**         | Gestión de paquetes                              | 1          |
| **Spring Boot**  | Backend que reemplazará los datos simulados      | 2 (futuro) |

Las versiones exactas están fijadas en `package.json` y `pnpm-lock.yaml`.

## Hoja de ruta

### Hito 1: frontend con datos simulados

| Fase                                      | Objetivo                                                 | Entregables                                                                                                       | Estado        |
| ----------------------------------------- | -------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- | ------------- |
| **0. Entorno**                            | Dejar una base reproducible y documentada                | Proyecto Vite con React y TypeScript, Tailwind CSS, estructura de carpetas, linter, README y repositorio          | ✅ Completada |
| **1. Diseño funcional y modelo de datos** | Especificar las interfaces y definir el dominio en tipos | Especificación de interfaces, tipos de etapa, ítem, bloqueo suave y caso quirúrgico, y datos ficticios de ejemplo | ⏳ En curso   |
| **2. Interfaz base**                      | Estructura visual y navegación                           | Banner, indicador de etapas, resumen del caso, vistas por etapa y pantalla de cierre                              | ⬜ Pendiente  |
| **3. Lógica del checklist**               | Implementar el comportamiento                            | Marcado de ítems, avance condicionado, diálogo de bloqueo suave y los cuatro bloqueos                             | ⬜ Pendiente  |
| **4. Capa de servicio**                   | Aislar el acceso a datos                                 | Interfaz `ChecklistService`, implementación con datos simulados, consumo desde la interfaz y estados de carga     | ⬜ Pendiente  |
| **5. Accesibilidad y pulido**             | Uso con teclado y lectores de pantalla                   | Navegación por teclado, contraste, etiquetas accesibles, estados de error y ajustes visuales                      | ⬜ Pendiente  |
| **6. Cierre y despliegue**                | Publicar y documentar                                    | README final, capturas, demo desplegada y licencia                                                                | ⬜ Pendiente  |

### Hito 2: backend (actualización futura)

| Fase                       | Objetivo                                                                                                          | Estado         |
| -------------------------- | ----------------------------------------------------------------------------------------------------------------- | -------------- |
| **Backend en Spring Boot** | Sustituir los datos simulados mediante una nueva implementación de la capa de servicio, sin modificar la interfaz | ⬜ Planificado |

El detalle de las fases del Hito 2 se definirá al completar el Hito 1.

## Cómo ejecutarlo en local

Requisitos: **Node.js** 20.19 o superior (o 22.12+) y **pnpm**. No se necesita ningún backend ni base de datos.

```bash
# Clonar el repositorio
git clone https://github.com/sabrinaceciliajeria-cmyk/Pausa-de-seguridad-quirurgica.git
cd Pausa-de-seguridad-quirurgica

# Instalar dependencias
pnpm install

# Iniciar el servidor de desarrollo
pnpm dev
```

| Comando      | Qué hace                                                 |
| ------------ | -------------------------------------------------------- |
| `pnpm dev`   | Inicia el servidor de desarrollo con recarga en caliente |
| `pnpm build` | Verifica los tipos y genera la versión de producción     |
| `pnpm lint`  | Analiza el código con ESLint                             |

## Calidad y convenciones

**Criterio de finalización de cada fase:** `pnpm lint` y `pnpm build` terminan sin errores, el comportamiento se comprueba manualmente en el navegador y el README refleja el nuevo estado.

- **Commits convencionales:** `feat:`, `fix:`, `docs:`, `chore:` y `refactor:`, con mensajes que describen el cambio.
- **Un commit por unidad de trabajo coherente**, no por sesión.
- **Accesibilidad como objetivo de diseño:** navegación completa por teclado, contraste suficiente, etiquetas para lectores de pantalla y estados que no dependan solo del color.
- **Sin datos reales:** todo dato de ejemplo es inventado.

## Limitaciones

- No es un dispositivo médico ni una herramienta de uso clínico.
- Es una aplicación solo frontend: no hay backend ni base de datos.
- No persiste información: al recargar, el estado se reinicia.
- No incluye autenticación, roles ni registro de auditoría.
- Los bloqueos son ayudas de interfaz, no validaciones clínicas.

## Autoría

**Sabrina Jeria Figueroa**: informática biomédica y desarrolladora full stack Java.

GitHub: [@sabrinaceciliajeria-cmyk](https://github.com/sabrinaceciliajeria-cmyk)

## Licencia

Pendiente de definir antes del despliegue (Fase 6).
