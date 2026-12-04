# Flagship Diplomatic Visit

- **Type:** Event
- **ID:** `STH_components.5078`
- **Listed in:** [Events > STH_components](https://www.stnewhorizons.org/ai/events/groups/sth-components.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_components&selectedEvent=STH_components.5078](https://www.stnewhorizons.org/events.html?namespace=STH_components&selectedEvent=STH_components.5078)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_components` (faction: generic, category: misc, 49 events)
- **Title:** Flagship Diplomatic Visit (text key `STH_components.5078.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_second_contact` ([image](https://www.stnewhorizons.org/pictures/second_contact.webp))
- **Source file:** `STH_component_events.txt`

## Description (4 variants)

The event text has 4 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 4

A flagship from the \[event_target:sth_flagship_diplomatic_mission_country.GetName\] has concluded a formal diplomatic visit to \[event_target:sth_flagship_diplomatic_mission_planet.GetName\]. Their officers arrived with star charts, research proposals, and the careful optimism of a power that believes diplomacy is a mission in itself.

**Condition** (this text is used if):

- **Target "sth flagship diplomatic mission country":**
  - Is Sth Flagship Federation Actor: **yes**

## Description variant 2 of 4

A flagship from the \[event_target:sth_flagship_diplomatic_mission_country.GetName\] has concluded an honour visit to \[event_target:sth_flagship_diplomatic_mission_planet.GetName\]. Their delegation spoke plainly, drank deeply, and treated military candour as the highest courtesy.

**Condition** (this text is used if):

- **Target "sth flagship diplomatic mission country":**
  - Is Sth Flagship Klingon Actor: **yes**

## Description variant 3 of 4

A flagship from the \[event_target:sth_flagship_diplomatic_mission_country.GetName\] has concluded a diplomatic visit to \[event_target:sth_flagship_diplomatic_mission_planet.GetName\]. The delegation was impeccably polite, though several departments remain convinced the visit had more than one purpose.

**Condition** (this text is used if):

- **Target "sth flagship diplomatic mission country":**
  - Is Sth Flagship Shadow Actor: **yes**

## Description variant 4 of 4

A flagship from the \[event_target:sth_flagship_diplomatic_mission_country.GetName\] has concluded a formal diplomatic visit to \[event_target:sth_flagship_diplomatic_mission_planet.GetName\]. Their senior officers have made every effort to present the mission as one of goodwill, cultural exchange, and mutual understanding.

**Condition** (this text is used if):

- **Target "sth flagship diplomatic mission country":**
  - **None of these:**
    - Is Sth Flagship Federation Actor: **yes**
    - Is Sth Flagship Klingon Actor: **yes**
    - Is Sth Flagship Shadow Actor: **yes**

## Options (1)

1. Receive their delegation.

## Option 1 of 1: Receive their delegation.

Button text key: `STH_components.5078.a`

## Triggered By (1)

Events that fire this event:

- [`STH_components.5076`](https://www.stnewhorizons.org/ai/events/STH_components.5076.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [`STH_components.5076`](https://www.stnewhorizons.org/ai/events/STH_components.5076.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_components.5076`](https://www.stnewhorizons.org/ai/events/STH_components.5076.md)
- depth 1: [Diplomatic Mission Complete](https://www.stnewhorizons.org/ai/events/STH_components.5077.md) (`STH_components.5077`)
- depth 1: [Flagship Diplomatic Visit](https://www.stnewhorizons.org/ai/events/STH_components.5078.md) (`STH_components.5078`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
