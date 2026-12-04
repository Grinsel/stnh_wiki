# Operatives Rescued on \[pre_ftl_planet.GetName\]

- **Type:** Event
- **ID:** `observation.202`
- **Listed in:** [Events > observation](https://www.stnewhorizons.org/ai/events/groups/observation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=observation&selectedEvent=observation.202](https://www.stnewhorizons.org/events.html?namespace=observation&selectedEvent=observation.202)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `observation` (faction: generic, category: misc, 105 events)
- **Title:** Operatives Rescued on \[pre_ftl_planet.GetName\] (text key `observation.202.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROMFROM`
- **Picture:** `GFX_evt_landing_ship` ([image](https://www.stnewhorizons.org/pictures/landing_ship.webp))
- **Source file:** `observation_events.txt`

## Description (4 variants)

The event text has 4 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 4

Operatives from the \[Root.GetName\] managed to evacuate several survivors from the crashed shuttle on \[pre_ftl_planet.GetName\]. The remaining debris was destroyed in a controlled explosion, leaving nothing but a small crater for the \[GetPreFTLLowerPlural\] to find.

The nation state where the incident occurred will no doubt blame its neighbors for this border violation, but hopefully the disruption to their natural development will prove minimal.

**Condition** (this text is used if):

- **The owner:**
  - Is a regular empire
- **Target "pre ftl country":**
  - Is Regular Pre Ftl: **yes**

## Description variant 2 of 4

Operatives from the \[Root.GetName\] managed to evacuate several survivors from the crashed shuttle on \[pre_ftl_planet.GetName\]. The remaining debris was destroyed in a controlled explosion, leaving nothing but a small crater for the \[GetPreFTLLowerPlural\] to find.

The collective consciousness where this incident occurred will no doubt blame its neighbors for the border violation, but hopefully the disruption to their natural development will prove minimal.

**Condition** (this text is used if):

- **The owner:**
  - Is a regular empire
- **Target "pre ftl country":**
  - Is Hive Mind Pre Ftl: **yes**

## Description variant 3 of 4

Operatives from the \[Root.GetName\] managed to evacuate several autonomous units from the crashed shuttle on \[pre_ftl_planet.GetName\]. The remaining debris was destroyed in a controlled explosion, leaving nothing but a small crater for the \[GetPreFTLLowerPlural\] to find.

The nation state where the incident occurred will no doubt blame its neighbors for this border violation, but hopefully the disruption to their natural development will prove minimal.

**Condition** (this text is used if):

- **The owner:**
  - Is not a regular empire
- **Target "pre ftl country":**
  - Is Regular Pre Ftl: **yes**

## Description variant 4 of 4

Operatives from the \[Root.GetName\] managed to evacuate several autonomous units from the crashed shuttle on \[pre_ftl_planet.GetName\]. The remaining debris was destroyed in a controlled explosion, leaving nothing but a small crater for the \[GetPreFTLLowerPlural\] to find.

The collective consciousness where this incident occurred will no doubt blame its neighbors for the border violation, but hopefully the disruption to their natural development will prove minimal.

**Condition** (this text is used if):

- **The owner:**
  - Is not a regular empire
- **Target "pre ftl country":**
  - Is Hive Mind Pre Ftl: **yes**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Target "pre ftl country":**
  - Set country flag *"new_stone_age"* (360 days)
  - **Random Situation:**
    - **Where:**
      - Is Situation Type: Technological Progression
    - Remove Situation Flag: Has Ongoing Observation Event Chain
- **Target "pre ftl planet.observation outpost":**
  - Set Event Locked: **no**

## Options (1)

1. Excellent.

## Option 1 of 1: Excellent.

Button text key: `EXCELLENT`

### Effects

- **The owner:**
  - **Gain monthly resources (scaled):**
    - Resource: Society Research
    - `value = 18`
    - `min = 350`
    - `max = 100000`

## Flags set by this event

`new_stone_age`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
