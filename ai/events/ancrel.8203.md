# Explosive Decompression

- **Type:** Event
- **ID:** `ancrel.8203`
- **Listed in:** [Events > ancrel](https://www.stnewhorizons.org/ai/events/groups/ancrel.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=ancrel&selectedEvent=ancrel.8203](https://www.stnewhorizons.org/events.html?namespace=ancrel&selectedEvent=ancrel.8203)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `ancrel` (faction: generic, category: misc, 40 events)
- **Title:** Explosive Decompression (text key `ancrel.8200.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_sabotaged_ship` ([image](https://www.stnewhorizons.org/pictures/sabotaged_ship.webp))
- **Source file:** `ancient_relics_random_site_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

During our survey of the station in the \[System.GetName\] system, our team inadvertently caused a section of the hull to lose integrity, triggering an explosive decompression.

Fortunately, no lives were lost in the incident, as our team was able to escape to unaffected areas of the station. However, the force of the decompression damaged several of the consoles they had been working on, and will cost a considerable amount to be repaired.

**Condition** (this text is used if):

- **Owner Species:**
  - Is Robotic: **no**

## Description variant 2 of 2

During our survey of the station in the \[System.GetName\] system, our team inadvertently caused a section of the hull to lose integrity, triggering an explosive decompression.

Fortunately, our \[Owner.GetArchaeologistPlural\] were unharmed, as they have been built to survive in open space for a time. However, the force of the decompression damaged several of the consoles they had been working on, and will cost a considerable amount to be repaired.

**Condition** (this text is used if):

- **Owner Species:**
  - Is Robotic: **yes**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source's source:**
  - Set Site Progress Locked: **yes**

## Options (2)

1. We shall provide all the funding they need.
2. This will delay us.

## Option 1 of 2: We shall provide all the funding they need.

Button text key: `ancrel.8203.A`

### Requires

The option can only be picked if:

- **The owner:**
  - **Resource Stockpile Compare:**
    - Resource: Energy Credits
    - Value: at least 100

### Effects

- **The owner:**
  - Small Fixed Energy Cost: **yes**
- **The source's source:**
  - +3 Add Stage Clues

## Option 2 of 2: This will delay us.

Button text key: `ancrel.8203.B`

### Effects

- **The source's source:**
  - -2 Add Stage Clues

## After Effects

Executed after the player has picked an option (whichever it is):

- **The source's source:**
  - Set Site Progress Locked: **no**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
