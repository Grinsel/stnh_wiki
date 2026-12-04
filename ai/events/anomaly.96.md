# Terra Firma

- **Type:** Event
- **ID:** `anomaly.96`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.96](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.96)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** Terra Firma (text key `anomaly.96.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `GFX_evt_continental` ([image](https://www.stnewhorizons.org/pictures/continental_planet.webp))
- **Source file:** `anomaly_events_3.txt`

## Description (3 variants)

The event text has 3 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 3

The directions inferred from the inscribed plaque were largely accurate.

This is the system of Sol, with the plaque apparently originating from the planet our astronomers have labeled Sol III.

**Condition** (this text is used if):

- **The owner:**
  - **None of these:**
    - Has **Xenophobe** ethic
    - Has **Fanatic Xenophobe** ethic
    - Has **Xenophile** ethic
    - Has **Fanatic Xenophile** ethic

## Description variant 2 of 3

We have found the alleged source of the tacky metal scrap we recovered. The system of Sol is a pinprick in space centered on a pitiful yellow dwarf, a backwater completely eclipsed by the splendor of the \[Root.Owner.GetName\].

**Condition** (this text is used if):

- **The owner:**
  - Has **Xenophobe** ethic OR Has **Fanatic Xenophobe** ethic

## Description variant 3 of 3

We have finally reached the system of Sol, a destination some being went to great pains to communicate through a very primitive medium. The plaque's point of origin is seemingly the third rock from the sun, which should be a continental planet.

**Condition** (this text is used if):

- **The owner:**
  - Has **Xenophile** ethic OR Has **Fanatic Xenophile** ethic

## Trigger Conditions

The event can only fire if:

- **The source:**
  - Star flag *"sol_target"* is set
- **The owner:**
  - Country flag *"sol_search"* is set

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
2. Make a statement. Jettison the plaque into their sun.
3. You shouted into the void, and we came.

## Option 1 of 3: Far shores indeed.

Button text key: `anomaly.96.a.neutral`

### Shows if

The option is only shown if:

- **The owner:**
  - **None of these:**
    - Has **Xenophobe** ethic
    - Has **Fanatic Xenophobe** ethic
    - Has **Xenophile** ethic
    - Has **Fanatic Xenophile** ethic

### Effects

- **The owner:**
  - **Gain monthly resources (scaled):**
    - Resource: Influence
    - `value = 12`
    - `min = 80`
    - `max = 175`
  - End event chain: *"find_sol_chain"*

## Option 2 of 3: Make a statement. Jettison the plaque into their sun.

Button text key: `anomaly.96.a.phobe`

### Shows if

The option is only shown if:

- **The owner:**
  - Has **Xenophobe** ethic OR Has **Fanatic Xenophobe** ethic

### Effects

- **The owner:**
  - **Gain monthly resources (scaled):**
    - Resource: Influence
    - `value = 12`
    - `min = 80`
    - `max = 175`
  - End event chain: *"find_sol_chain"*

## Option 3 of 3: You shouted into the void, and we came.

Button text key: `anomaly.96.a.phile`

### Shows if

The option is only shown if:

- **The owner:**
  - Has **Xenophile** ethic OR Has **Fanatic Xenophile** ethic

### Effects

- **The owner:**
  - **Gain monthly resources (scaled):**
    - Resource: Influence
    - `value = 12`
    - `min = 80`
    - `max = 175`
  - End event chain: *"find_sol_chain"*

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
