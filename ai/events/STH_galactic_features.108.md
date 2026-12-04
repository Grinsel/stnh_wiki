# The Swarm

- **Type:** Event
- **ID:** `STH_galactic_features.108`
- **Listed in:** [Events > STH_galactic_features](https://www.stnewhorizons.org/ai/events/groups/sth-galactic-features.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.108](https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.108)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_galactic_features` (faction: generic, category: misc, 128 events)
- **Title:** The Swarm (text key `STH_galactic_features.108.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_altamid_3` ([image](https://www.stnewhorizons.org/pictures/altamid3.webp))
- **Source file:** `STH_galactic_features_events.txt`

## Description

The Altamid swarm fleet has been destroyed and with it \[altamidLeader.GetName\]'s threat to the \[Root.GetName\].

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- End event chain: *"altamid_chain"*
- **Abort Special Project:**
  - Type: Disrupting The Swarm
  - Location: Root.Capital Scope

## Options (1)

1. A tragic end for a \[Root.GetSpeciesName\] hero.

## Option 1 of 1: A tragic end for a \[Root.GetSpeciesName\] hero.

Button text key: `STH_galactic_features.108.a`

## Triggered By (1)

Events that fire this event:

- [`STH_galactic_features.107`](https://www.stnewhorizons.org/ai/events/STH_galactic_features.107.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`STH_galactic_features.107`](https://www.stnewhorizons.org/ai/events/STH_galactic_features.107.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_galactic_features.107`](https://www.stnewhorizons.org/ai/events/STH_galactic_features.107.md)
- depth 1: [The Swarm](https://www.stnewhorizons.org/ai/events/STH_galactic_features.108.md) (`STH_galactic_features.108`) <- **this event**

## Situation log event chains

This event starts, advances, checks or ends these situation-log event chains (quest entries):

### `altamid_chain`

- **Title:** none in the data
- **Picture:** `sth_GFX_evt_theSkinOfEvil1`
- **Source file:** `STH_generic_event_chains.txt`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
