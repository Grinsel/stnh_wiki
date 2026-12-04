# Terra Firma

- **Type:** Event
- **ID:** `anomaly.106`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.106](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.106)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** Terra Firma (text key `anomaly.106.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `GFX_evt_continental` ([image](https://www.stnewhorizons.org/pictures/continental_planet.webp))
- **Source file:** `anomaly_events_3.txt`

## Description (3 variants)

The event text has 3 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 3

The directions inferred from the audiovisual record were largely accurate.

This is the system of Sol, with the disc apparently originating from the planet our astronomers have labeled Sol III.

## Description variant 2 of 3

We have found the alleged source of the tacky disc we recovered. The system of Sol is a pinprick in space centered on a pitiful yellow dwarf, a backwater completely eclipsed by the splendor of the \[Root.Owner.GetName\].

## Description variant 3 of 3

We have finally reached the system of Sol, a destination some being went to great pains to communicate through a very primitive medium. The disc's point of origin is seemingly the third rock from the sun, which should be a continental planet.

## Trigger Conditions

The event can only fire if:

- **The owner:**
  - Country flag *"sol_search"* is set
- **The source:**
  - Star flag *"sol_target"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Remove star flag *"sol_target"*
- **The owner:**
  - Remove country flag *"sol_search"*
  - **Add Event Chain Counter:**
    - Event Chain: Find Sol Chain
    - Counter: Alien System Found
    - `amount = 1`

## Options (3)

1. Far shores indeed.
2. Make a statement. Jettison the record into their sun.
3. You shouted into the void, and we came.

## Option 1 of 3: Far shores indeed.

Button text key: `anomaly.106.a.neutral`

### Effects

- **The owner:**
  - **Gain monthly resources (scaled):**
    - Resource: Influence
    - `value = 6`
    - `min = 40`
    - `max = 100`
  - End event chain: *"find_sol_chain"*

## Option 2 of 3: Make a statement. Jettison the record into their sun.

Button text key: `anomaly.106.a.phobe`

### Effects

- **Exclusive Trigger:**
  - **The owner:**
    - Has **Xenophobe** ethic OR Has **Fanatic Xenophobe** ethic
- **The owner:**
  - **Gain monthly resources (scaled):**
    - Resource: Influence
    - `value = 6`
    - `min = 40`
    - `max = 100`
  - End event chain: *"find_sol_chain"*

## Option 3 of 3: You shouted into the void, and we came.

Button text key: `anomaly.106.a.phile`

### Effects

- **Exclusive Trigger:**
  - **The owner:**
    - Has **Xenophile** ethic OR Has **Fanatic Xenophile** ethic
- **The owner:**
  - **Gain monthly resources (scaled):**
    - Resource: Influence
    - `value = 6`
    - `min = 40`
    - `max = 100`
  - End event chain: *"find_sol_chain"*

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
