# The Exile

- **Type:** Event
- **ID:** `anomaly.170`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.170](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.170)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** The Exile (text key `anomaly.170.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `GFX_evt_outpost` ([image](https://www.stnewhorizons.org/pictures/outpost.webp))
- **Source file:** `anomaly_events_3.txt`

## Description

The readings originate from a small research outpost - which the \[Root.Owner.GetName\] has no records of establishing or indeed authorizing - on the surface of \[FromFrom.GetName\]. It is staffed by one \[Root.Owner.GetSpeciesAdj\] scientist, a fairly talented and industrious one if their research on \[FromFrom.GetName\] is anything to go by. There is a problem with regards to their identity however; we have been unable to match them against official state records, and they refuse to identify themselves save for stating that they are "an exile."

They have expressed an interest in returning to \[Root.Owner.Capital.GetName\] and serving the \[Root.Owner.GetName\] directly, on the condition that the \[Root.GetName\] immediately depart \[FromFrom.GetName\] and no \[Root.Owner.GetSpeciesAdj\] ships ever return there.

## Trigger Conditions

The event can only fire if:

- **The source:**
  - Planet class is **Class D (Dwarf Planet)**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - Set country flag *"FROZ_BASE_FLAG"*

## Options (2)

1. Out of the question. Search every nook and cranny of that outpost.
2. The \[Root.Owner.GetRulerTitle\] welcomes the exile back into the fold.

## Option 1 of 2: Out of the question. Search every nook and cranny of that outpost.

Button text key: `anomaly.170.a`

### Effects

- **The owner:**
  - **Gain monthly resources (scaled):**
    - Resource: Physics Research
    - `value = 24`
    - `min = 500`
    - `max = 1000000`
- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **20:**
      - Trigger event [anomaly.172](https://www.stnewhorizons.org/ai/events/anomaly.172.md) after 5 days
    - **80:**
      - Trigger event [anomaly.171](https://www.stnewhorizons.org/ai/events/anomaly.171.md) after 5 days

### Triggers events

- [Cold and Empty](https://www.stnewhorizons.org/ai/events/anomaly.171.md) (`anomaly.171`)
- [Down Below](https://www.stnewhorizons.org/ai/events/anomaly.172.md) (`anomaly.172`)

## Option 2 of 2: The \[Root.Owner.GetRulerTitle\] welcomes the exile back into the fold.

Button text key: `anomaly.170.b`

**Tooltip:** *The Exile, a Level 3 Scientist, joins our empire.* (key `anomaly.170.b.tooltip`)

### Effects

- ***Behind the scenes:***
  - **The owner:**
    - **Create a new leader:**
      - Class: Scientist
      - Species: Owner Species
      - Name: NAME The Exile
      - +3 Skill
      - +30 Set Age
      - Event Leader: **yes**
      - **Traits:**
        - Gain trait: **Resilient**
    - **The newly created leader:**
      - +500 Add Experience

## Triggers (2)

Events this event fires:

- [Cold and Empty](https://www.stnewhorizons.org/ai/events/anomaly.171.md) (`anomaly.171`) - from option 1
- [Down Below](https://www.stnewhorizons.org/ai/events/anomaly.172.md) (`anomaly.172`) - from option 1

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [The Exile](https://www.stnewhorizons.org/ai/events/anomaly.170.md) (`anomaly.170`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [The Exile](https://www.stnewhorizons.org/ai/events/anomaly.170.md) (`anomaly.170`) <- **this event**
- depth 1: [Cold and Empty](https://www.stnewhorizons.org/ai/events/anomaly.171.md) (`anomaly.171`)
- depth 1: [Down Below](https://www.stnewhorizons.org/ai/events/anomaly.172.md) (`anomaly.172`)

## Flags set by this event

`FROZ_BASE_FLAG`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
