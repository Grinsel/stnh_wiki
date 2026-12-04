# Bajoran Resistance

- **Type:** Event
- **ID:** `STH_occupation_situation.81`
- **Listed in:** [Events > STH_occupation_situation](https://www.stnewhorizons.org/ai/events/groups/sth-occupation-situation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_occupation_situation&selectedEvent=STH_occupation_situation.81](https://www.stnewhorizons.org/events.html?namespace=STH_occupation_situation&selectedEvent=STH_occupation_situation.81)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_occupation_situation` (faction: dominion, category: misc, 95 events)
- **Title:** Bajoran Resistance (text key `STH_occupation_situation.81.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `root`
- **Picture:** `sth_GFX_evt_vedekAssembly` ([image](https://www.stnewhorizons.org/pictures/vedekAssembly.webp))
- **Source file:** `STH_bajoran_occupation_situation_events.txt`

## Description

After months of investigating the Bajoran underground resistance cells, we have finally tracked down the local militia's base of operation in the outskirts of Rakhanta province.

Upon further questioning the leader of the resistance our away team has acquired intelligence suggesting another sabotage operation targeting \[Root.Solar_System.Starbase.GetName\].

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Planet Bajor
  - **The star system:**
    - **Starbase:**
      - Remember this as target *"bajoran_starbase"*

## Options (1)

1. Investigate the station.

## Option 1 of 1: Investigate the station.

Button text key: `STH_occupation_situation.81.a`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_occupation_situation.82](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.82.md) after 60 days (random delay up to 30 days)

### Triggers events

- [Subspace Interferences](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.82.md) (`STH_occupation_situation.82`)

## Triggered By (1)

Events that fire this event:

- [Subspace Interferences](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.80.md) (`STH_occupation_situation.80`) - via option 1 "Dispatch a counter-insurgency team."

## Triggers (1)

Events this event fires:

- [Subspace Interferences](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.82.md) (`STH_occupation_situation.82`) - from option 1

## Event Chain

Part of a chain of 29 events linked by triggering. Chain start: [Peace conference sabotaged](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.115.md) (`STH_occupation_situation.115`); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Peace conference sabotaged](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.115.md) (`STH_occupation_situation.115`)
- depth 1: [Bajoran population pacified](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.130.md) (`STH_occupation_situation.130`)
- depth 2: [Subspace Interferences](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.82.md) (`STH_occupation_situation.82`)
- depth 3: [Bajoran Resistance](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.81.md) (`STH_occupation_situation.81`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
