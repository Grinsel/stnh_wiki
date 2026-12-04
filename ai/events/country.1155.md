# Mass Extinction: Study Complete

- **Type:** Event
- **ID:** `country.1155`
- **Listed in:** [Events > country](https://www.stnewhorizons.org/ai/events/groups/country.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=country&selectedEvent=country.1155](https://www.stnewhorizons.org/events.html?namespace=country&selectedEvent=country.1155)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `country` (faction: generic, category: misc, 49 events)
- **Title:** Mass Extinction: Study Complete (text key `country.1155.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_metropolis` ([image](https://www.stnewhorizons.org/pictures/metropolis.webp))
- **Source file:** `country_events_2.txt`

## Description

While the research expedition often yielded unexpected results, \[Root.GetSpeciesAdj\] scientists now have access to an unprecedented wealth of data with which to accurately model the future of \[Root.Capital.GetName\].

Initial reports suggest that \[Root.Capital.GetName\] will be in no real danger for at least a dozen generations, save from freak cosmic events or the violent collapse of the \[Root.GetName\].

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remove country flag *"massex_1_found"*
- Remove country flag *"massex_2_found"*
- Remove country flag *"massex_3_found"*
- Remove country flag *"massex_4_found"*
- Remove country flag *"massex_5_found"*
- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Massex 1 Planet
  - Remove planet flag *"massex_1_planet"*
- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Massex 2 Planet
  - Remove planet flag *"massex_2_planet"*
- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Massex 3 Planet
  - Remove planet flag *"massex_3_planet"*
- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Massex 4 Planet
  - Remove planet flag *"massex_4_planet"*
- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Massex 5 Planet
  - Remove planet flag *"massex_5_planet"*

## Options (2)

1. What else can we learn from these planets?
2. The \[Root.GetSpeciesName\] people should be put at ease.

## Option 1 of 2: What else can we learn from these planets?

Button text key: `country.1155.a`

### Effects

- End event chain: *"mass_extinction_chain"*
- **Gain monthly resources (scaled):**
  - Resource: Physics Research
  - `value = 24`
  - `min = 500`
  - `max = 1000000`
- **Gain monthly resources (scaled):**
  - Resource: Society Research
  - `value = 24`
  - `min = 500`
  - `max = 1000000`

## Option 2 of 2: The \[Root.GetSpeciesName\] people should be put at ease.

Button text key: `country.1155.b`

### Effects

- End event chain: *"mass_extinction_chain"*
- **Gain monthly resources (scaled):**
  - Resource: Influence
  - `value = 12`
  - `min = 80`
  - `max = 175`
- **Gain monthly resources (scaled):**
  - Resource: Unity
  - `value = 18`

## Triggered By (5)

Events that fire this event:

- [Mass Extinction: Asteroid](https://www.stnewhorizons.org/ai/events/country.1130.md) (`country.1130`) - via option 1 "OK"
- [Mass Extinction: Molten](https://www.stnewhorizons.org/ai/events/country.1135.md) (`country.1135`) - via option 1 "OK"
- [Mass Extinction: Barren](https://www.stnewhorizons.org/ai/events/country.1140.md) (`country.1140`) - via option 1 "OK"
- [Mass Extinction: Toxic](https://www.stnewhorizons.org/ai/events/country.1145.md) (`country.1145`) - via option 1 "OK"
- [Mass Extinction: Frozen](https://www.stnewhorizons.org/ai/events/country.1150.md) (`country.1150`) - via option 1 "OK"

## Event Chain

Part of a chain of 6 events linked by triggering. Chain start: [Mass Extinction: Asteroid](https://www.stnewhorizons.org/ai/events/country.1130.md) (`country.1130`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Mass Extinction: Asteroid](https://www.stnewhorizons.org/ai/events/country.1130.md) (`country.1130`)
- depth 1: [Mass Extinction: Study Complete](https://www.stnewhorizons.org/ai/events/country.1155.md) (`country.1155`) <- **this event**
- depth 2: [Mass Extinction: Molten](https://www.stnewhorizons.org/ai/events/country.1135.md) (`country.1135`)
- depth 2: [Mass Extinction: Barren](https://www.stnewhorizons.org/ai/events/country.1140.md) (`country.1140`)
- depth 2: [Mass Extinction: Toxic](https://www.stnewhorizons.org/ai/events/country.1145.md) (`country.1145`)
- depth 2: [Mass Extinction: Frozen](https://www.stnewhorizons.org/ai/events/country.1150.md) (`country.1150`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
