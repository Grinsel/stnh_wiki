# The Qomar join the Galaxy

- **Type:** Event
- **ID:** `fallen_empires_awakening.2000`
- **Listed in:** [Events > fallen_empires_awakening](https://www.stnewhorizons.org/ai/events/groups/fallen-empires-awakening.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=fallen_empires_awakening&selectedEvent=fallen_empires_awakening.2000](https://www.stnewhorizons.org/events.html?namespace=fallen_empires_awakening&selectedEvent=fallen_empires_awakening.2000)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `fallen_empires_awakening` (faction: generic, category: misc, 6 events)
- **Title:** The Qomar join the Galaxy (text key `fallen_empires_awakening.2000.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `from`
- **Picture:** `GFX_evt_fallen_empire` ([image](https://www.stnewhorizons.org/pictures/fallen_empire.webp))
- **Source file:** `fallen_empire_awakening_events.txt`

## Description

It began as a subtle shift in \[From.GetAdjective\] behaviour. Many within the Alliance have considered that the Qomar have sat on the sidelines for too long, contemplating their equations until the introduction of a simple song and music woke them from their slumber. Gathering information for their return to the galactic stage.

In \[From.GetSpeciesName\] space, fleets are gathering, armies are being mustered and powerful weapons brought online. For the first time in an age, the \[From.GetName\] are looking outwards beyond their borders and towards the galaxy at large.

Their advance weapons combined with their belief that all other civilisations are inferior make them a concern for all in the region.

## Options (1)

1. Giants in the playground...

## Option 1 of 1: Giants in the playground...

Button text key: `fallen_empires_awakening.2.a`

### Effects

- Set country flag *"fallen_empire_target"*
- **Add Casus Belli:**
  - Type: Cb Fallen Empire
  - Who: Event Target:Qomar Planetary Alliance
  - `days = -1`

### Flags set

`fallen_empire_target`

## Triggered By (1)

Events that fire this event:

- [`fallen_empires_awakening.10`](https://www.stnewhorizons.org/ai/events/fallen_empires_awakening.10.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 58 events linked by triggering. Chain start: [Special Project Completed](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.502.md) (`STH_minor_anomaly.502`); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Special Project Completed](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.502.md) (`STH_minor_anomaly.502`)
- depth 1: [First Contact](https://www.stnewhorizons.org/ai/events/action.1.md) (`action.1`)
- depth 2: [`fallen_empires_awakening.2001`](https://www.stnewhorizons.org/ai/events/fallen_empires_awakening.2001.md)
- depth 3: [`fallen_empires_awakening.10`](https://www.stnewhorizons.org/ai/events/fallen_empires_awakening.10.md)
- depth 4: [The Qomar join the Galaxy](https://www.stnewhorizons.org/ai/events/fallen_empires_awakening.2000.md) (`fallen_empires_awakening.2000`) <- **this event**

## Flags set by this event

`fallen_empire_target`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
