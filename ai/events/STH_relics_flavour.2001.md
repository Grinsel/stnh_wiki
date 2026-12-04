# Vulcan Archaeologist

- **Type:** Event
- **ID:** `STH_relics_flavour.2001`
- **Listed in:** [Events > STH_relics_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-relics-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_relics_flavour&selectedEvent=STH_relics_flavour.2001](https://www.stnewhorizons.org/events.html?namespace=STH_relics_flavour&selectedEvent=STH_relics_flavour.2001)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_relics_flavour` (faction: generic, category: misc, 98 events)
- **Title:** Vulcan Archaeologist (text key `STH_relics_flavour.2001.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_stone_of_gol_start` ([image](https://www.stnewhorizons.org/pictures/stone_of_gol_start.webp))
- **Source file:** `STH_relics_flavour.txt`

## Description

A Vulcan archaeologist has approached us, telling a story of an ancient device called the 'Stone of Gol' which was an ancient weapon conceived on Vulcan during the turbulent times before the Time of Awakening.

Until recently it was believed to have been destroyed by the Vulcan gods but in reality, the weapon became disassembled in the Time of Awakening and its three pieces have been scattered over large distances of space.

The archaeologist seeks to reunite the pieces and study it, but will ensure we receive the relic afterwards.

## Trigger Conditions

The event can only fire if:

- **Not:** Country flag *"stone_of_gol_intro"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"stone_of_gol_intro"*

## Options (3)

1. We agree.
2. We agree, it is our heritage.
3. This is nonsense. We decline.

## Option 1 of 3: We agree.

Button text key: `STH_relics_flavour.2001.a`

### Shows if

The option is only shown if:

- **None of the following:**
  - Country flag *"vulcan_high_command"* is set OR Country flag *"confederacy_of_surak"* is set

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_relics_flavour.2002](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2002.md) after 30 days
- **Begin event chain:**
  - Event Chain: Stone Of Gol Chain
  - **Target:** THIS

### Triggers events

- [Stone of Gol](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2002.md) (`STH_relics_flavour.2002`)

## Option 2 of 3: We agree, it is our heritage.

Button text key: `STH_relics_flavour.2001.b`

### Shows if

The option is only shown if:

- Country flag *"vulcan_high_command"* is set OR Country flag *"confederacy_of_surak"* is set

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_relics_flavour.2002](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2002.md) after 30 days
- **Begin event chain:**
  - Event Chain: Stone Of Gol Chain
  - **Target:** THIS

### Triggers events

- [Stone of Gol](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2002.md) (`STH_relics_flavour.2002`)

## Option 3 of 3: This is nonsense. We decline.

Button text key: `STH_relics_flavour.2001.c`

### Effects

- Medium Fixed Influence Reward: **yes**

## Triggered By (1)

Events that fire this event:

- [`STH_relics_flavour.2000`](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2000.md) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [Stone of Gol](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2002.md) (`STH_relics_flavour.2002`) - from option 1, option 2

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [`STH_relics_flavour.2000`](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2000.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_relics_flavour.2000`](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2000.md)
- depth 1: [Vulcan Archaeologist](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2001.md) (`STH_relics_flavour.2001`) <- **this event**
- depth 2: [Stone of Gol](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2002.md) (`STH_relics_flavour.2002`)

## Situation log event chains

This event starts, advances, checks or ends these situation-log event chains (quest entries):

### `stone_of_gol_chain`

- **Title:** none in the data
- **Counters:** `stone_of_gol_clues` (goal 3)
- **Picture:** `sth_GFX_evt_stone_of_gol`
- **Source file:** `STH_generic_event_chains.txt`
- **Other events referring to it (4):** [Stone of Gol](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2010.md) (`STH_relics_flavour.2010`), [Stone of Gol](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2021.md) (`STH_relics_flavour.2021`), [Stone of Gol](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2031.md) (`STH_relics_flavour.2031`), [Stone of Gol](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2032.md) (`STH_relics_flavour.2032`)

## Flags set by this event

`stone_of_gol_intro`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
