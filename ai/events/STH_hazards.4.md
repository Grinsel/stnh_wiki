# \[badlands_ship_damaged_major.GetName\] suffers serious damage in the Badlands

- **Type:** Event
- **ID:** `STH_hazards.4`
- **Listed in:** [Events > STH_hazards](https://www.stnewhorizons.org/ai/events/groups/sth-hazards.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_hazards&selectedEvent=STH_hazards.4](https://www.stnewhorizons.org/events.html?namespace=STH_hazards&selectedEvent=STH_hazards.4)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_hazards` (faction: generic, category: misc, 8 events)
- **Title:** \[badlands_ship_damaged_major.GetName\] suffers serious damage in the Badlands (text key `STH_hazards.4.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_badlands` ([image](https://www.stnewhorizons.org/pictures/badlands.webp))
- **Source file:** `STH_hazard_events.txt`

## Description

The \[badlands_ship_damaged_major.solar_system.GetName\] are a hostile and dangerous region of space and unfortunately the \[badlands_ship_damaged_major.GetName\] has suffered severe damage at the hands of one of the graviational anomalies that exist in the region.

The risk of further damage will only increase the longer the ship remains in proximity to the area. \[Root.GetName\] Fleet Control recommends immediate withdrawal from the vicinity.

## Trigger Conditions

The event can only fire if:

- The star system exists
- **The fleet:**
  - **The star system:**
    - Star flag *"badlands"* is set
- **None of these:**
  - **The owner:**
    - Country flag *"maquisRebels"* is set
    - Country flag *"bajor_occupation_country"* is set
    - Country flag *"bajoran_republic"* is set
  - **The fleet:**
    - The leader exists
    - **The leader:**
      - Has Total Skill: at most 5

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remember this as target *"badlands_ship_damaged_major"*

## Options (1)

1. We must conclude our business there swiftly.

## Option 1 of 1: We must conclude our business there swiftly.

Button text key: `STH_hazards.4.a`

### Effects

- +75 Reduce Hp Percent

## Triggered By (2)

Events that fire this event:

- [`STH_hazards.1`](https://www.stnewhorizons.org/ai/events/STH_hazards.1.md) - via its own effects (not a specific option)
- [`STH_hazards.2`](https://www.stnewhorizons.org/ai/events/STH_hazards.2.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [`STH_hazards.1`](https://www.stnewhorizons.org/ai/events/STH_hazards.1.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_hazards.1`](https://www.stnewhorizons.org/ai/events/STH_hazards.1.md)
- depth 1: [`STH_hazards.2`](https://www.stnewhorizons.org/ai/events/STH_hazards.2.md)
- depth 1: [\[badlands_ship_damaged_minor.GetName\] damaged in Hostile Region](https://www.stnewhorizons.org/ai/events/STH_hazards.3.md) (`STH_hazards.3`)
- depth 1: [\[badlands_ship_damaged_major.GetName\] suffers serious damage in the Badlands](https://www.stnewhorizons.org/ai/events/STH_hazards.4.md) (`STH_hazards.4`) <- **this event**
- depth 1: [\[badlands_ship_destroyed.GetName\] lost in the Badlands](https://www.stnewhorizons.org/ai/events/STH_hazards.5.md) (`STH_hazards.5`)
- depth 1: [Ship Lost in the Badlands](https://www.stnewhorizons.org/ai/events/STH_hazards.7.md) (`STH_hazards.7`)
- depth 2: [Crew Recovered](https://www.stnewhorizons.org/ai/events/STH_hazards.6.md) (`STH_hazards.6`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
