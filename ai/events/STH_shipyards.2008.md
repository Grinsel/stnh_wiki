# Flagship disbanded

- **Type:** Event
- **ID:** `STH_shipyards.2008`
- **Listed in:** [Events > STH_shipyards](https://www.stnewhorizons.org/ai/events/groups/sth-shipyards.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_shipyards&selectedEvent=STH_shipyards.2008](https://www.stnewhorizons.org/events.html?namespace=STH_shipyards&selectedEvent=STH_shipyards.2008)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_shipyards` (faction: generic, category: misc, 125 events)
- **Title:** Flagship disbanded (text key `STH_hero_ship_design.2.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_enterprise_legacy` ([image](https://www.stnewhorizons.org/pictures/enterprise_legacy.webp))
- **Source file:** `STH_naval_shipyards_events.txt`

## Description

The pride of the fleet, the \[From.GetName\] has been retired. Whilst the vessel has served us well, the retirement of the ship will allow a new flagship to be constructed.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - **For any owned ship where:**
    - Ship flag *"hero_ship_enterpriseA"* is set
- **Then do:**
  - **Pick a random owned ship:**
    - **Where:**
      - Ship flag *"hero_ship_enterpriseA"* is set
    - **The leader:**
      - Unassign leader: THIS
    - **The fleet:**
      - **The leader:**
        - Unassign leader: THIS
    - Remember this as target *"From"*
    - Delete Ship: THIS
- **If the following is true:**
  - **For any owned ship where:**
    - Ship flag *"flag_ship_constitutionA"* is set
- **Then do:**
  - **Pick a random owned ship:**
    - **Where:**
      - Ship flag *"flag_ship_constitutionA"* is set
    - **The leader:**
      - Unassign leader: THIS
    - **The fleet:**
      - **The leader:**
        - Unassign leader: THIS
    - Remember this as target *"From"*
    - Delete Ship: THIS

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `sth_understood`

### Effects

- Tiny Fixed Unity Reward: **yes**
- Remove country flag *"flag_ship_owned"*
- Set country flag *"fed_exploration_cruiser_cona_decom"*

### Flags set

`fed_exploration_cruiser_cona_decom`

## Triggered By (1)

Events that fire this event:

- [Flagship Retirement](https://www.stnewhorizons.org/ai/events/STH_shipyards.20.md) (`STH_shipyards.20`) - via option 3 "Retire the Enterprise-A"

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 9.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md)
- depth 4: [USS Titan NCC-1777 Commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.528.md) (`STH_shipyards.528`)
- depth 5: [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.30.md) (`STH_shipyards.30`)
- depth 6: [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.29.md) (`STH_shipyards.29`)
- depth 7: [Advanced Starship Design Bureau](https://www.stnewhorizons.org/ai/events/STH_shipyards.10.md) (`STH_shipyards.10`)
- depth 8: [Flagship Retirement](https://www.stnewhorizons.org/ai/events/STH_shipyards.20.md) (`STH_shipyards.20`)
- depth 9: [Flagship disbanded](https://www.stnewhorizons.org/ai/events/STH_shipyards.2008.md) (`STH_shipyards.2008`) <- **this event**

## Flags set by this event

`fed_exploration_cruiser_cona_decom`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
