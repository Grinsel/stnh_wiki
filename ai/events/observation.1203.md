# \[pre_ftl_planet.GetName\]: Implants Not Removed

- **Type:** Event
- **ID:** `observation.1203`
- **Listed in:** [Events > observation](https://www.stnewhorizons.org/ai/events/groups/observation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=observation&selectedEvent=observation.1203](https://www.stnewhorizons.org/events.html?namespace=observation&selectedEvent=observation.1203)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `observation` (faction: generic, category: misc, 105 events)
- **Title:** \[pre_ftl_planet.GetName\]: Implants Not Removed (text key `observation.1203.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROMFROMFROM`
- **Picture:** `GFX_evt_burning_settlement` ([image](https://www.stnewhorizons.org/pictures/burning_settlement.webp))
- **Source file:** `observation_events.txt`

## Description

The last of our \[pre_ftl_country.GetSpeciesName\] test subjects on \[pre_ftl_planet.GetName\] have succumbed to the effects of their defective brain implants. Many went completely berserk, shrieking random code segments from the \[Root.GetSpeciesName\] programming language used in their implants while savagely attacking anyone or anything in their immediate vicinity.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **FROMFROMFROM:**
  - Remember this as target *"pre_ftl_planet"*
  - **The owner:**
    - Remember this as target *"pre_ftl_country"*

## Options (1)

1. How could this have happened?

## Option 1 of 1: How could this have happened?

Button text key: `observation.1203.a`

### Effects

- **Target "pre ftl planet":**
  - **Repeat while:**
    - `count = 2`
    - **Weighted Random Owned Pop Group:**
      - Kill Single Pop: **yes**
- ***Behind the scenes:***
  - Trigger event [observation.1204](https://www.stnewhorizons.org/ai/events/observation.1204.md) after 900 days (random delay up to 1800 days)

### Triggers events

- [`observation.1204`](https://www.stnewhorizons.org/ai/events/observation.1204.md)

## Triggers (1)

Events this event fires:

- [`observation.1204`](https://www.stnewhorizons.org/ai/events/observation.1204.md) - from option 1

## Event Chain

Part of a chain of 5 events linked by triggering. Chain start: [`observation.1200`](https://www.stnewhorizons.org/ai/events/observation.1200.md); this event is at depth 3.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`observation.1200`](https://www.stnewhorizons.org/ai/events/observation.1200.md)
- depth 1: [\[pre_ftl_planet.GetName\]: Implant Malfunctions](https://www.stnewhorizons.org/ai/events/observation.1201.md) (`observation.1201`)
- depth 2: [`observation.1204`](https://www.stnewhorizons.org/ai/events/observation.1204.md)
- depth 3: [\[pre_ftl_planet.GetName\]: Implants Embraced](https://www.stnewhorizons.org/ai/events/observation.1205.md) (`observation.1205`)
- depth 3: [\[pre_ftl_planet.GetName\]: Implants Not Removed](https://www.stnewhorizons.org/ai/events/observation.1203.md) (`observation.1203`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
