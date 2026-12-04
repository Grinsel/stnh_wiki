# Wanderlust: The Window Closes

- **Type:** Event
- **ID:** `country.1055`
- **Listed in:** [Events > country](https://www.stnewhorizons.org/ai/events/groups/country.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=country&selectedEvent=country.1055](https://www.stnewhorizons.org/events.html?namespace=country&selectedEvent=country.1055)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `country` (faction: generic, category: misc, 49 events)
- **Title:** Wanderlust: The Window Closes (text key `country.1055.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `root`
- **Picture:** `GFX_evt_wormhole` ([image](https://www.stnewhorizons.org/pictures/wormhole.webp))
- **Source file:** `country_events_2.txt`

## Description

The Science Ship is empty.

All suits for extra-vehicular activity remain in their pods, and the ship logs state that the airlock has never been exit-cycled.

The ship still orbits the star, but is now under \[Root.Owner.GetSpeciesAdj\] control.

## Options (1)

1. An unnerving end.

## Option 1 of 1: An unnerving end.

Button text key: `country.1055.a`

**Tooltip:** *The Science Ship has been repossessed and its basic functions remain operational.* (key `country.1055.a.tooltip`)

### Effects

- **The owner:**
  - End event chain: *"rogue_scientist_3_chain"*
- ***Behind the scenes:***
  - Set Disabled: **no**
  - **The owner:**
    - Set country flag *"completed_rogue_scientist"*

### Flags set

`completed_rogue_scientist`

## Triggered By (1)

Events that fire this event:

- [Head of Research](https://www.stnewhorizons.org/ai/events/country.1053.md) (`country.1053`) - via option 1 "Head Researcher?"

## Event Chain

Part of a chain of 5 events linked by triggering. Chain start: [country.1050.name](https://www.stnewhorizons.org/ai/events/country.1050.md) (`country.1050`); this event is at depth 4.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [country.1050.name](https://www.stnewhorizons.org/ai/events/country.1050.md) (`country.1050`)
- depth 1: [country.1051.name](https://www.stnewhorizons.org/ai/events/country.1051.md) (`country.1051`)
- depth 2: [country.1052.name](https://www.stnewhorizons.org/ai/events/country.1052.md) (`country.1052`)
- depth 3: [Head of Research](https://www.stnewhorizons.org/ai/events/country.1053.md) (`country.1053`)
- depth 4: [Wanderlust: The Window Closes](https://www.stnewhorizons.org/ai/events/country.1055.md) (`country.1055`) <- **this event**

## Flags set by this event

`completed_rogue_scientist`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
