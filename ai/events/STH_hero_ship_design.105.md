# A new ship has been commissioned

- **Type:** Event
- **ID:** `STH_hero_ship_design.105`
- **Listed in:** [Events > STH_hero_ship_design](https://www.stnewhorizons.org/ai/events/groups/sth-hero-ship-design.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_hero_ship_design&selectedEvent=STH_hero_ship_design.105](https://www.stnewhorizons.org/events.html?namespace=STH_hero_ship_design&selectedEvent=STH_hero_ship_design.105)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_hero_ship_design` (faction: generic, category: misc, 23 events)
- **Title:** A new ship has been commissioned (text key `STH_hero_ship_design.generic.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_romulanTNGEra` ([image](https://www.stnewhorizons.org/pictures/romulanTNGEra.webp))
- **Source file:** `STH_hero_ship_design.txt`

## Description

Once in a while a ship leaves drydock ready to weave its destiny amongst the stars. Such a ship has now been commissioned and is ready to make history; a new legend has begun...

## Trigger Conditions

The event can only fire if:

- **None of these:**
  - **The owner:**
    - Country flag *"khazara_comissioned"* is set
  - **The fleet:**
    - **For any owned ship where:**
      - Ship flag *"hero_ship_khazara"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set ship flag *"hero_ship_khazara"*
- Set ship flag *"legend_ship"*
- Rename to **"IRW Khazara"**
- Apply modifier **"TNG"**
- Apply modifier **"Dedicated Named Vessel"**

## Options (2)

1. Understood.
2. Not right now.

## Option 1 of 2: Understood.

Button text key: `sth_understood`

### Effects

- **The owner:**
  - Gain Energy Credits -500, Alloys -500, Trained Officers -500
- **The owner:**
  - Set country flag *"khazara_comissioned"*

### Flags set

`khazara_comissioned`

## Option 2 of 2: Not right now.

Button text key: `sth_notrightnow`

### Effects

- **The owner:**
  - Set country flag *"khazara_comissioned"* (720 days)

### Flags set

`khazara_comissioned`

## Triggered By (1)

Events that fire this event:

- [`STH_hero_ship_design.100`](https://www.stnewhorizons.org/ai/events/STH_hero_ship_design.100.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 6 events linked by triggering. Chain start: [`STH_hero_ship_design.100`](https://www.stnewhorizons.org/ai/events/STH_hero_ship_design.100.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_hero_ship_design.100`](https://www.stnewhorizons.org/ai/events/STH_hero_ship_design.100.md)
- depth 1: [A new ship has been commissioned](https://www.stnewhorizons.org/ai/events/STH_hero_ship_design.101.md) (`STH_hero_ship_design.101`)
- depth 1: [A new ship has been commissioned](https://www.stnewhorizons.org/ai/events/STH_hero_ship_design.102.md) (`STH_hero_ship_design.102`)
- depth 1: [A new ship has been commissioned](https://www.stnewhorizons.org/ai/events/STH_hero_ship_design.103.md) (`STH_hero_ship_design.103`)
- depth 1: [A new ship has been commissioned](https://www.stnewhorizons.org/ai/events/STH_hero_ship_design.104.md) (`STH_hero_ship_design.104`)
- depth 1: [A new ship has been commissioned](https://www.stnewhorizons.org/ai/events/STH_hero_ship_design.105.md) (`STH_hero_ship_design.105`) <- **this event**

## Flags set by this event

`hero_ship_khazara`, `khazara_comissioned`, `legend_ship`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
