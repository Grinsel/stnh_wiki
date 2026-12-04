# A Vital Clue Found

- **Type:** Event
- **ID:** `STH_gomtuu.5`
- **Listed in:** [Events > STH_gomtuu](https://www.stnewhorizons.org/ai/events/groups/sth-gomtuu.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_gomtuu&selectedEvent=STH_gomtuu.5](https://www.stnewhorizons.org/events.html?namespace=STH_gomtuu&selectedEvent=STH_gomtuu.5)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_gomtuu` (faction: generic, category: misc, 34 events)
- **Title:** A Vital Clue Found (text key `STH_gomtuu.5.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_spaceBattle1` ([image](https://www.stnewhorizons.org/pictures/spaceBattle1.webp))
- **Source file:** `STH_gomtuu_events.txt`

## Description

During the battle our Science Officer located the computer core from one of the Pirate ships. If our scientists can get a hold of the data held within this core we should be able to piece together what happened and track down where our target has fled to.

As long as it is safe to do so, we should call in a Science ship to investigate this clue.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Create Ambient Object:**
  - Type: Alien Probe Debris
  - Location: Event Target:Sth Gomtuu Planet3 Flag 1
  - **Entity Offset:**
    - `min = 10`
    - `max = 20`
  - **Entity Offset Height:**
    - `min = 10`
    - `max = 15`
- **Last Created Ambient Object:**
  - Set Ambient Object Flag: Gomtuu Pirate CountryDebris
  - Remember this globally as target *"gomtuu_pirate_countryDebris"*

## Options (1)

1. We must obtain that clue!

## Option 1 of 1: We must obtain that clue!

Button text key: `STH_gomtuu.5.a`

### Effects

- **Enable special project:**
  - Name: Investigate Gomtuu search debris
  - Location: Event Target:Gomtuu Pirate CountryDebris

## Triggered By (1)

Events that fire this event:

- [It's a trap!](https://www.stnewhorizons.org/ai/events/STH_gomtuu.4.md) (`STH_gomtuu.4`) - via option 1 "Red Alert."

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [It's a trap!](https://www.stnewhorizons.org/ai/events/STH_gomtuu.4.md) (`STH_gomtuu.4`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [It's a trap!](https://www.stnewhorizons.org/ai/events/STH_gomtuu.4.md) (`STH_gomtuu.4`)
- depth 1: [A Vital Clue Found](https://www.stnewhorizons.org/ai/events/STH_gomtuu.5.md) (`STH_gomtuu.5`) <- **this event**

## Flags set by this event

`gomtuu_pirate_countryDebris`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
