# preftl.0

- **Type:** Event
- **ID:** `preftl.0`
- **Listed in:** [Events > preftl](https://www.stnewhorizons.org/ai/events/groups/preftl.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.0](https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.0)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `preftl` (faction: generic, category: misc, 111 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `first_contact_dlc_situation_events.txt`

## Trigger Conditions

The event can only fire if:

- Country type is **Primitive**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Depending on:**
  - Trigger: Has Pre Ftl Age
  - **Stone Age:**
    - Trigger event [preftl.199](https://www.stnewhorizons.org/ai/events/preftl.199.md)
  - **Bronze Age:**
    - Trigger event [preftl.299](https://www.stnewhorizons.org/ai/events/preftl.299.md)
  - **Iron Age:**
    - Trigger event [preftl.399](https://www.stnewhorizons.org/ai/events/preftl.399.md)
  - **Late Medieval Age:**
    - Trigger event [preftl.499](https://www.stnewhorizons.org/ai/events/preftl.499.md)
  - **Renaissance Age:**
    - Trigger event [preftl.599](https://www.stnewhorizons.org/ai/events/preftl.599.md)
  - **Steam Age:**
    - Trigger event [preftl.699](https://www.stnewhorizons.org/ai/events/preftl.699.md)
  - **Industrial Age:**
    - Trigger event [preftl.799](https://www.stnewhorizons.org/ai/events/preftl.799.md)
  - **Machine Age:**
    - Trigger event [preftl.899](https://www.stnewhorizons.org/ai/events/preftl.899.md)
  - **Atomic Age:**
    - Trigger event [preftl.999](https://www.stnewhorizons.org/ai/events/preftl.999.md)
  - **Early Space Age:**
    - Trigger event [preftl.1099](https://www.stnewhorizons.org/ai/events/preftl.1099.md)

## After Effects

Executed after the player has picked an option (whichever it is):

- **Start Situation:**
  - Type: Technological Progression
- Destroy Situation: From

## Triggers (10)

Events this event fires:

- [`preftl.199`](https://www.stnewhorizons.org/ai/events/preftl.199.md) - from the event's own effects (not a specific option)
- [`preftl.299`](https://www.stnewhorizons.org/ai/events/preftl.299.md) - from the event's own effects (not a specific option)
- [`preftl.399`](https://www.stnewhorizons.org/ai/events/preftl.399.md) - from the event's own effects (not a specific option)
- [`preftl.499`](https://www.stnewhorizons.org/ai/events/preftl.499.md) - from the event's own effects (not a specific option)
- [`preftl.599`](https://www.stnewhorizons.org/ai/events/preftl.599.md) - from the event's own effects (not a specific option)
- [`preftl.699`](https://www.stnewhorizons.org/ai/events/preftl.699.md) - from the event's own effects (not a specific option)
- [`preftl.799`](https://www.stnewhorizons.org/ai/events/preftl.799.md) - from the event's own effects (not a specific option)
- [`preftl.899`](https://www.stnewhorizons.org/ai/events/preftl.899.md) - from the event's own effects (not a specific option)
- [`preftl.999`](https://www.stnewhorizons.org/ai/events/preftl.999.md) - from the event's own effects (not a specific option)
- [`preftl.1099`](https://www.stnewhorizons.org/ai/events/preftl.1099.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 30 events linked by triggering. Chain start: [`preftl.0`](https://www.stnewhorizons.org/ai/events/preftl.0.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`preftl.0`](https://www.stnewhorizons.org/ai/events/preftl.0.md) <- **this event**
- depth 1: [`preftl.1099`](https://www.stnewhorizons.org/ai/events/preftl.1099.md)
- depth 1: [`preftl.199`](https://www.stnewhorizons.org/ai/events/preftl.199.md)
- depth 1: [`preftl.299`](https://www.stnewhorizons.org/ai/events/preftl.299.md)
- depth 1: [`preftl.399`](https://www.stnewhorizons.org/ai/events/preftl.399.md)
- depth 1: [`preftl.499`](https://www.stnewhorizons.org/ai/events/preftl.499.md)
- depth 1: [`preftl.599`](https://www.stnewhorizons.org/ai/events/preftl.599.md)
- depth 1: [`preftl.699`](https://www.stnewhorizons.org/ai/events/preftl.699.md)
- depth 1: [`preftl.799`](https://www.stnewhorizons.org/ai/events/preftl.799.md)
- depth 1: [`preftl.899`](https://www.stnewhorizons.org/ai/events/preftl.899.md)
- depth 1: [`preftl.999`](https://www.stnewhorizons.org/ai/events/preftl.999.md)
- depth 2: [The Space Age](https://www.stnewhorizons.org/ai/events/preftl.1100.md) (`preftl.1100`)
- depth 2: [Enlightenment Completed](https://www.stnewhorizons.org/ai/events/preftl.1105.md) (`preftl.1105`)
- depth 2: [\[From.GetName\]](https://www.stnewhorizons.org/ai/events/preftl.180.md) (`preftl.180`)
- depth 2: [Bronze Age Civilization Appears](https://www.stnewhorizons.org/ai/events/preftl.200.md) (`preftl.200`)
- depth 2: [The Iron Age](https://www.stnewhorizons.org/ai/events/preftl.300.md) (`preftl.300`)
- depth 2: [Printing Press](https://www.stnewhorizons.org/ai/events/preftl.400.md) (`preftl.400`)
- depth 2: [Explosives](https://www.stnewhorizons.org/ai/events/preftl.500.md) (`preftl.500`)
- depth 2: [Steam Power](https://www.stnewhorizons.org/ai/events/preftl.600.md) (`preftl.600`)
- depth 2: [An Industrial Revolution](https://www.stnewhorizons.org/ai/events/preftl.700.md) (`preftl.700`)
- depth 2: [Radio Signals](https://www.stnewhorizons.org/ai/events/preftl.800.md) (`preftl.800`)
- depth 2: [Splitting the Atom](https://www.stnewhorizons.org/ai/events/preftl.900.md) (`preftl.900`)
- depth 2: [First Satellite](https://www.stnewhorizons.org/ai/events/preftl.1000.md) (`preftl.1000`)
- depth 2: [Incoming Transmission](https://www.stnewhorizons.org/ai/events/observation.111.md) (`observation.111`)
- depth 2: [Missile Strikes Observation Post!](https://www.stnewhorizons.org/ai/events/observation.112.md) (`observation.112`)
- depth 3: [Incoming Transmission](https://www.stnewhorizons.org/ai/events/observation.110.md) (`observation.110`)
- depth 4: [Missile Strikes Observation Post!](https://www.stnewhorizons.org/ai/events/observation.109.md) (`observation.109`)
- depth 5: [Successful Extraction](https://www.stnewhorizons.org/ai/events/observation.106.md) (`observation.106`)
- depth 6: [Religious Conflicts on \[pre_ftl_planet.GetName\]](https://www.stnewhorizons.org/ai/events/observation.107.md) (`observation.107`)
- depth 6: [Situation Calms on \[pre_ftl_planet.GetName\]](https://www.stnewhorizons.org/ai/events/observation.108.md) (`observation.108`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
