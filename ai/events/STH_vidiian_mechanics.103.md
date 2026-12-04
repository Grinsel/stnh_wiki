# We have exhausted a group of organ donors...

- **Type:** Event
- **ID:** `STH_vidiian_mechanics.103`
- **Listed in:** [Events > STH_vidiian_mechanics](https://www.stnewhorizons.org/ai/events/groups/sth-vidiian-mechanics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_vidiian_mechanics&selectedEvent=STH_vidiian_mechanics.103](https://www.stnewhorizons.org/events.html?namespace=STH_vidiian_mechanics&selectedEvent=STH_vidiian_mechanics.103)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_vidiian_mechanics` (faction: vidiian, category: misc, 8 events)
- **Title:** We have exhausted a group of organ donors... (text key `STH_vidiian_mechanics.103.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:vidiianOrganHarvesting_organ_storage_pop_planet`
- **Picture:** `sth_GFX_evt_memorial1` ([image](https://www.stnewhorizons.org/pictures/memorial1.webp))
- **Source file:** `STH_vidiian_mechanics.txt`

## Description

An unexpected increase in the demand for organs has exhausted the usefulness of a group \[vidiianOrganHarvesting_organ_storage_pop.GetSpeciesNamePlural\] on \[vidiianOrganHarvesting_organ_storage_pop_planet.GetName\].

## Trigger Conditions

The event can only fire if:

- Species class is **Humanoid**

## Options (1)

1. We must seek more viable organ donors...

## Option 1 of 1: We must seek more viable organ donors...

Button text key: `STH_vidiian_mechanics.103.a`

### Effects

- **Target "vidiianOrganHarvesting organ storage pop":**
  - Kill Single Pop: **yes**

## Triggered By (1)

Events that fire this event:

- [`STH_vidiian_mechanics.102`](https://www.stnewhorizons.org/ai/events/STH_vidiian_mechanics.102.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`STH_vidiian_mechanics.102`](https://www.stnewhorizons.org/ai/events/STH_vidiian_mechanics.102.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_vidiian_mechanics.102`](https://www.stnewhorizons.org/ai/events/STH_vidiian_mechanics.102.md)
- depth 1: [We have exhausted a group of organ donors...](https://www.stnewhorizons.org/ai/events/STH_vidiian_mechanics.103.md) (`STH_vidiian_mechanics.103`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
