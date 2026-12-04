# Explosive Decompression

- **Type:** Event
- **ID:** `ancrel.8202`
- **Listed in:** [Events > ancrel](https://www.stnewhorizons.org/ai/events/groups/ancrel.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=ancrel&selectedEvent=ancrel.8202](https://www.stnewhorizons.org/events.html?namespace=ancrel&selectedEvent=ancrel.8202)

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

Fortunately, no lives were lost in the incident, as our team was able to escape to unaffected areas of the station. It seems no vital equipment was damaged either, so the investigation will not face any undue setbacks as a result.

**Condition** (this text is used if):

- **Owner Species:**
  - Is Robotic: **no**

## Description variant 2 of 2

During our survey of the station in the \[System.GetName\] system, our team inadvertently caused a section of the hull to lose integrity, triggering an explosive decompression.

Fortunately, our \[Owner.GetArchaeologistPlural\] were unharmed, as they have been built to survive in open space for a time. They were therefore able continue their work undeterred.

**Condition** (this text is used if):

- **Owner Species:**
  - Is Robotic: **yes**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source's source:**
  - Set Site Progress Locked: **yes**

## Options (1)

1. That was close.

## Option 1 of 1: That was close.

Button text key: `site_success`

### Effects

- **The source's source:**
  - +3 Add Stage Clues

## After Effects

Executed after the player has picked an option (whichever it is):

- **The source's source:**
  - Set Site Progress Locked: **no**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
