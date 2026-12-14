# ⚔️ Entregable 02 — Arena de Escuadrones: Dragones 🐉 vs Robots 🤖

Práctica de Angular 19 (componentes *standalone*) en la que se construye una arena de combate interactiva entre **Dragones** y **Robots**. Sirve para practicar:

- La **reactividad con Signals** (`signal`, `computed`).
- El **nuevo Control Flow** (`@for` con `@empty`, `@if` / `@else if` / `@else`).
- La comunicación **padre ↔ hijo** con `@Input()` y `@Output()`.
- Los **Pipes**, uno propio y uno nativo.

---

## 🚀 Puesta en marcha

Requisitos: **Node.js 18.19+** (o 20+) y **npm**.

```bash
npm install     # instalar dependencias
npm start       # servidor de desarrollo en http://localhost:4200
```

| Ruta | Contenido |
|------|-----------|
| `/` | **Misión 02**: la guía teórica con demos (Signals, Control Flow, Pipes). |
| `/reto` | **Entregable 02**: la Arena de Escuadrones. |

Cualquier otra ruta redirige a `/`.

Otros comandos:

```bash
npm run build   # compilación de producción en dist/
npm test        # tests unitarios con Karma + Jasmine
```

---

## 🗂️ Estructura del proyecto

```text
src/app/
├── challenge/                         # ENTREGABLE 02 (/reto)
│   ├── challenge.component.ts|html|css    # Componente contenedor: estado y lógica
│   ├── faction-badge.pipe.ts              # Pipe personalizado factionBadge
│   └── fighter-card/
│       └── fighter-card.component.ts|html|css   # Componente hijo: tarjeta de un combatiente
├── models/
│   ├── fighter.model.ts               # Modelo Fighter, Faction y FighterStatus
│   └── skill.model.ts                 # Modelo usado en la Misión 02
├── mission-view/                      # Página de la Misión 02 (/)
├── components/                        # Demos de la Misión 02 (counter-lab, skill-list, child-card, pipes-demo)
├── pipes/mayus.pipe.ts                # Pipe de ejemplo de la Misión 02
├── shared/components/code-modal/      # Modal para ver el código fuente de las demos
├── app.component.ts                   # Raíz con <router-outlet>
├── app.config.ts
└── app.routes.ts                      # Rutas '' y 'reto'
```

---

## 🧩 Cómo está resuelto el entregable

### 1. Estado reactivo con Signals — `ChallengeComponent`

El contenedor guarda la lista de combatientes en un signal, que arranca con **2 dragones y 2 robots**:

```ts
readonly fighters = signal<Fighter[]>(this.initialFighters);
```

| Combatiente | Bando | Vida | Ataque |
|---|---|---|---|
| Ignis el Temible | 🐉 Dragón | 120 | 35 |
| Draco del Abismo | 🐉 Dragón | 90 | 45 |
| Mecha-Titan v4 | 🤖 Robot | 150 | 30 |
| Cyber-Drone Z | 🤖 Robot | 80 | 25 |

Señales computadas:

| `computed` | Qué calcula |
|---|---|
| `dragonHealth` | Suma de la vida de todos los dragones. |
| `robotHealth` | Suma de la vida de todos los robots. |
| `marcador` | `🏆 Los Dragones 🐉 dominan la batalla`, `🏆 Los Robots 🤖 dominan la batalla` o `¡Empate épico!`. |
| `allDefeated` | `true` si quedan combatientes y **todos** están `derrotado`. |

Todas las modificaciones del array son **inmutables**: se usan `update()` con `map` o `filter`, nunca `push` ni cambios directos sobre el objeto, para que los `computed` se recalculen siempre.

| Método | Efecto |
|---|---|
| `onToggleAttack(id)` | −15 de vida (como mínimo 0). Estado `herido`, o `derrotado` si llega a 0. |
| `onToggleHealth(id)` | +10 de vida (como máximo `maxHealth`). Estado `listo` si se llena, si no `herido`. Un derrotado curado vuelve como `herido`. |
| `onToggleRetired(id)` | Quita al combatiente del array. |
| `restoreDefault()` | Devuelve la arena a los 4 combatientes iniciales con la vida completa. |

### 2. Renderizado con Control Flow

```html
@for (fighter of fighters(); track fighter.id) {
  <app-fighter-card [fighter]="fighter"
                    (attack)="onToggleAttack($event)"
                    (heal)="onToggleHealth($event)"
                    (dismiss)="onToggleRetired($event)" />
} @empty {
  <!-- «¡La arena está desierta! …» + botón 🔄 Reiniciar batalla -->
}
```

- **`@empty`**: aparece cuando se han retirado todos los combatientes y la lista está vacía.
- **`@if (allDefeated())`**: si siguen todos en la arena pero derrotados, `@empty` no salta porque la lista no está vacía. En ese caso se muestra *«¡Todos los combatientes han caído en combate! 💀»* con su botón de reinicio.
- **`@if (fighters().length !== 0)`**: el marcador con la vida de cada bando y el mensaje de dominancia solo se muestra si queda alguien en la arena.
- Además hay un botón general **🔄 Reiniciar partida** que siempre está visible.

### 3. Componente hijo — `FighterCardComponent`

```ts
@Input({ required: true }) fighter!: Fighter;
@Output() attack  = new EventEmitter<number>();   // ⚔️ Atacar
@Output() heal    = new EventEmitter<number>();   // 🧪 Sanar
@Output() dismiss = new EventEmitter<number>();   // 🚪 Retirar
```

- Es un componente **presentacional**: no tiene estado propio. Emite el `id` del combatiente y el padre decide qué cambia.
- El botón **Atacar** se desactiva si el combatiente está `derrotado`. **Sanar** y **Retirar** están siempre activos.
- Estilos para el derrotado: el *host* recibe la clase `is-defeated` cuando `health === 0` y el atributo `data-faction` según el bando, y el emoji pasa a mostrarse con 💀 (`🐉 · 💀` / `🤖 · 💀`).

### 4. Pipes

- **Personalizado, `factionBadge`** (`challenge/faction-badge.pipe.ts`): convierte el bando en un emblema.
  - `'dragon'` → `🐉 DRAGÓN ALFA`
  - `'robot'` → `🤖 ROBOT TITÁN`
- **Nativo, `percent`**: muestra el porcentaje de vida que le queda al combatiente.
  ```html
  💚 {{ (fighter.health / fighter.maxHealth) | percent }}
  ```

---

## ✅ Cómo comprobarlo

1. Abre `http://localhost:4200/reto`.
2. Pulsa **⚔️ Atacar** y **🧪 Sanar**: el porcentaje de la tarjeta, los totales de cada bando y el mensaje 🏆 cambian al momento.
3. Ataca a un combatiente hasta dejarlo a 0: aparece con 💀, con el estilo de derrotado y con **Atacar** desactivado.
4. Derrota a todos: aparece la pancarta *«¡Todos los combatientes han caído en combate! 💀»*.
5. Retira a todos con **🚪 Retirar**: salta el bloque `@empty` (*«¡La arena está desierta!…»*) y desaparece el marcador.
6. Pulsa **🔄 Reiniciar**: vuelven los 4 combatientes con la vida completa.

---

## 🛠️ Tecnologías

- Angular 19.2 (componentes *standalone*, Signals, Control Flow)
- TypeScript 5.7
- RxJS 7.8
- Karma + Jasmine para los tests

> El enunciado completo de la práctica está en [`enunciados.md`](./enunciados.md).
