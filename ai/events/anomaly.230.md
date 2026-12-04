# Grimacing

- **Type:** Event
- **ID:** `anomaly.230`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.230](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.230)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** Grimacing (text key `anomaly.230.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `GFX_evt_cold_barren` ([image](https://www.stnewhorizons.org/pictures/cold_barren_planet.webp))
- **Source file:** `anomaly_events_3.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

The very geological structure of \[From.GetName\] is indeed in flux, driven by what Science Officer \[Root.GetLeaderName\] assures us is a tectonic process as fascinating as it is esoteric. What is of more interest to the \[Root.Owner.GetName\] is that we may be able to strategically halt the planet's ceaseless, chaotic self-transformation. In short, a near-instant terraforming of the planet into something slightly - if not entirely - more habitable, is theoretically possible.

\[Root.GetLeaderName\] estimates that an additional 200 Energy Credits will be needed to power a thorough mapping of planetary activity and determine the validity of what the Science Officer has termed "a surgical terraforming strike." Of course, we can always choose to terraform it using existing technologies at a later date.

**Condition** (this text is used if):

- **The owner:**
  - Has researched **Terraforming**

## Description variant 2 of 2

The very geological structure of \[From.GetName\] is indeed in flux, driven by what Science Officer \[Root.GetLeaderName\] assures us is a tectonic process as fascinating as it is esoteric. What is of more interest to the \[Root.Owner.GetName\] is that we may be able to strategically halt the planet's ceaseless, chaotic self-transformation. In short, a near-instant stabilization of the planet into something slightly - if not entirely - more habitable, is theoretically possible.

\[Root.GetLeaderName\] estimates that an additional 200 Energy Credits will be needed to power a thorough mapping of planetary activity and determine the validity of what the Science Officer has termed "a surgical terraforming strike." Actual terraforming lies beyond our grasp at present, so this is an exciting opportunity.

**Condition** (this text is used if):

- **The owner:**
  - **Not:** Has researched **Terraforming**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Clear Deposits: **yes**

## Options (2)

1. Just study its natural processes.
2. The \[Root.GetName\] will have its 200 credits.

## Option 1 of 2: Just study its natural processes.

Button text key: `anomaly.230.a`

**Tooltip:** *Adds the Grimacing modifier to \[From.GetName\]: +4* (key `anomaly.230.a.tooltip`)

### Effects

- ***Behind the scenes:***
  - **The source:**
    - Apply modifier **"Grimacing"** for -1 days
    - Add deposit: **Anomalous Readings**

## Option 2 of 2: The \[Root.GetName\] will have its 200 credits.

Button text key: `anomaly.230.b`

**Tooltip:** *Spend Energy Credits to attempt to stabilize the planet in a more favorable state, with roughly a 50% chance of success.* (key `anomaly.230.b.tooltip`)

### Requires

The option can only be picked if:

- **The owner:**
  - **Resource Stockpile Compare:**
    - Resource: Energy Credits
    - Value: at least 200

### Effects

- **The owner:**
  - Medium Fixed Energy Cost: **yes**
- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **50:**
      - Trigger event [anomaly.231](https://www.stnewhorizons.org/ai/events/anomaly.231.md) after 5 days
    - **50:**
      - Trigger event [anomaly.232](https://www.stnewhorizons.org/ai/events/anomaly.232.md) after 5 days

### Triggers events

- [Tactical Terraforming](https://www.stnewhorizons.org/ai/events/anomaly.231.md) (`anomaly.231`)
- [Tactical Terraforming Failed](https://www.stnewhorizons.org/ai/events/anomaly.232.md) (`anomaly.232`)

## Triggers (2)

Events this event fires:

- [Tactical Terraforming](https://www.stnewhorizons.org/ai/events/anomaly.231.md) (`anomaly.231`) - from option 2
- [Tactical Terraforming Failed](https://www.stnewhorizons.org/ai/events/anomaly.232.md) (`anomaly.232`) - from option 2

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [Grimacing](https://www.stnewhorizons.org/ai/events/anomaly.230.md) (`anomaly.230`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Grimacing](https://www.stnewhorizons.org/ai/events/anomaly.230.md) (`anomaly.230`) <- **this event**
- depth 1: [Tactical Terraforming](https://www.stnewhorizons.org/ai/events/anomaly.231.md) (`anomaly.231`)
- depth 1: [Tactical Terraforming Failed](https://www.stnewhorizons.org/ai/events/anomaly.232.md) (`anomaly.232`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
