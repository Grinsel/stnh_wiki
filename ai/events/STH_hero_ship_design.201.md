# A new ship has been commissioned

- **Type:** Event
- **ID:** `STH_hero_ship_design.201`
- **Listed in:** [Events > STH_hero_ship_design](https://www.stnewhorizons.org/ai/events/groups/sth-hero-ship-design.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_hero_ship_design&selectedEvent=STH_hero_ship_design.201](https://www.stnewhorizons.org/events.html?namespace=STH_hero_ship_design&selectedEvent=STH_hero_ship_design.201)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_hero_ship_design` (faction: generic, category: misc, 23 events)
- **Title:** A new ship has been commissioned (text key `STH_hero_ship_design.generic.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_cardassian_ship` ([image](https://www.stnewhorizons.org/pictures/cardassian.webp))
- **Source file:** `STH_hero_ship_design.txt`

## Description

Once in a while a ship leaves drydock ready to weave its destiny amongst the stars. Such a ship has now been commissioned and is ready to make history; a new legend has begun...

## Trigger Conditions

The event can only fire if:

- Wrath Of Khan Era: OR Next Generation Era:
- **None of these:**
  - **The owner:**
    - Country flag *"kraxon_comissioned"* is set
  - **The fleet:**
    - **For any owned ship where:**
      - Ship flag *"hero_ship_kraxon"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set ship flag *"hero_ship_kraxon"*
- Set ship flag *"legend_ship"*
- Rename to **"CNS Kraxon"**
- Apply modifier **"TNG"**
- Apply modifier **"Dedicated Named Vessel"**
- **The newly created ship:**
  - Apply Era Buff: **yes**

## Options (2)

1. Understood.
2. Not right now.

## Option 1 of 2: Understood.

Button text key: `sth_understood`

### Effects

- **The owner:**
  - Gain Energy Credits -600, Alloys -600, Trained Officers -50
- **The owner:**
  - Set country flag *"kraxon_comissioned"*

### Flags set

`kraxon_comissioned`

## Option 2 of 2: Not right now.

Button text key: `sth_notrightnow`

### Effects

- **The owner:**
  - Set country flag *"kraxon_comissioned"* (720 days)

### Flags set

`kraxon_comissioned`

## Triggered By (1)

Events that fire this event:

- [`STH_hero_ship_design.200`](https://www.stnewhorizons.org/ai/events/STH_hero_ship_design.200.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [`STH_hero_ship_design.200`](https://www.stnewhorizons.org/ai/events/STH_hero_ship_design.200.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_hero_ship_design.200`](https://www.stnewhorizons.org/ai/events/STH_hero_ship_design.200.md)
- depth 1: [A new ship has been commissioned](https://www.stnewhorizons.org/ai/events/STH_hero_ship_design.201.md) (`STH_hero_ship_design.201`) <- **this event**
- depth 1: [A new ship has been commissioned](https://www.stnewhorizons.org/ai/events/STH_hero_ship_design.202.md) (`STH_hero_ship_design.202`)
- depth 1: [A new ship has been commissioned](https://www.stnewhorizons.org/ai/events/STH_hero_ship_design.203.md) (`STH_hero_ship_design.203`)

## Flags set by this event

`hero_ship_kraxon`, `kraxon_comissioned`, `legend_ship`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
