# Gomtuu seeks revenge

- **Type:** Event
- **ID:** `STH_gomtuu.19`
- **Listed in:** [Events > STH_gomtuu](https://www.stnewhorizons.org/ai/events/groups/sth-gomtuu.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_gomtuu&selectedEvent=STH_gomtuu.19](https://www.stnewhorizons.org/events.html?namespace=STH_gomtuu&selectedEvent=STH_gomtuu.19)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_gomtuu` (faction: generic, category: misc, 34 events)
- **Title:** Gomtuu seeks revenge (text key `STH_gomtuu.19.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:gomtuuLocation`
- **Picture:** `sth_GFX_evt_exploding_ship` ([image](https://www.stnewhorizons.org/pictures/exploding_ship.webp))
- **Source file:** `STH_gomtuu_events.txt`

## Description

It appears that Gomtuu remembers our lack of support and is showing little distinction between attacker and bystander.

The massive ship is determined to take its anger out on anything in its way and that includes our ships and planets. We must defend ourselves!

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"sth_gomtuu_rampage"*
- **If the following is true:**
  - Target "gomtuu country" exists
- **Then do:**
  - **Target "gomtuu country":**
    - **Set Faction Hostility:**
      - Become hostile towards yes
- **If the following is true:**
  - Target "gomtuu fleet" exists
- **Then do:**
  - **Target "gomtuu fleet":**
    - Set Fleet Stance: Aggressive
    - Set Aggro Range Measure From: Self
    - +500 Set Aggro Range

## Options (1)

1. What have we unleashed?

## Option 1 of 1: What have we unleashed?

Button text key: `STH_gomtuu.19.a`

### Effects

- Medium Fixed Influence Cost: **yes**

## Triggered By (4)

Events that fire this event:

- [Tin Man found safe](https://www.stnewhorizons.org/ai/events/STH_gomtuu.8.md) (`STH_gomtuu.8`) - via option 2 "Now is our chance, attack!", option 3 "We cannot let filth like this live."
- [Tin Man found injured](https://www.stnewhorizons.org/ai/events/STH_gomtuu.9.md) (`STH_gomtuu.9`) - via option 2 "Attack whilst it is injured!", option 3 "It does not deserve to live."
- [Pirates defeated](https://www.stnewhorizons.org/ai/events/STH_gomtuu.17.md) (`STH_gomtuu.17`) - via option 2 "What will happen next?", option 3 "Now is our chance to attack Gomtuu."
- [`STH_gomtuu.29`](https://www.stnewhorizons.org/ai/events/STH_gomtuu.29.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 22 events linked by triggering. Chain start: [`STH_gomtuu.7`](https://www.stnewhorizons.org/ai/events/STH_gomtuu.7.md); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_gomtuu.7`](https://www.stnewhorizons.org/ai/events/STH_gomtuu.7.md)
- depth 1: [Tin Man found safe](https://www.stnewhorizons.org/ai/events/STH_gomtuu.8.md) (`STH_gomtuu.8`)
- depth 2: [Gomtuu seeks revenge](https://www.stnewhorizons.org/ai/events/STH_gomtuu.19.md) (`STH_gomtuu.19`) <- **this event**

## Flags set by this event

`sth_gomtuu_rampage`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
