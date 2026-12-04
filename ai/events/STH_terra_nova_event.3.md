# Terra Nova

- **Type:** Event
- **ID:** `STH_terra_nova_event.3`
- **Listed in:** [Events > STH_terra_nova_event](https://www.stnewhorizons.org/ai/events/groups/sth-terra-nova-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_terra_nova_event&selectedEvent=STH_terra_nova_event.3](https://www.stnewhorizons.org/events.html?namespace=STH_terra_nova_event&selectedEvent=STH_terra_nova_event.3)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_terra_nova_event` (faction: generic, category: anomaly, 21 events)
- **Title:** Terra Nova (text key `STH_terra_nova_event.3.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `Root`
- **Picture:** `sth_GFX_evt_terra_nova_2` ([image](https://www.stnewhorizons.org/pictures/terraNova2.webp))
- **Source file:** `STH_anomaly_terraNova.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

'Captain's log supplemental. The away team's shuttle has landed on the surface near the colony. All that they have found so far are empty buildings covered in rust and foliage. There are no signs of weapons fire or any other indication of what happened here.'

Captain \[Root.GetLeaderName\] orders the away team to the colony's communication relay to pull whatever information can be accessed.

The Captain and the security officer begin to search the area for further clues.

**Condition** (this text is used if):

- **The owner:**
  - Has Transporters: **no**

## Description variant 2 of 2

'Captain's log supplemental. The away team has beamed to the surface near the colony. All that they have found so far are empty buildings covered in rust and foliage. There are no signs of weapons fire or any other indication of what happened here.'

Captain \[Root.GetLeaderName\] orders the away team to the colony's communication relay to pull whatever information can be accessed.

The Captain and the security officer begin to search the area for further clues.

**Condition** (this text is used if):

- **The owner:**
  - Has Transporters: **yes**

## Options (1)

1. Continue the search.

## Option 1 of 1: Continue the search.

Button text key: `STH_terra_nova_event.3.a`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **60:**
      - **Modifier:**
        - `factor = 1000`
        - Global flag *"STH_canon_mode_on"* is set
      - Trigger event [STH_terra_nova_event.4](https://www.stnewhorizons.org/ai/events/STH_terra_nova_event.4.md) after 30 days
    - **25:**
      - Trigger event [STH_terra_nova_event.5](https://www.stnewhorizons.org/ai/events/STH_terra_nova_event.5.md) after 30 days
    - **15:**
      - Trigger event [STH_terra_nova_event.6](https://www.stnewhorizons.org/ai/events/STH_terra_nova_event.6.md) after 30 days

### Triggers events

- [Terra Nova](https://www.stnewhorizons.org/ai/events/STH_terra_nova_event.4.md) (`STH_terra_nova_event.4`)
- [Terra Nova](https://www.stnewhorizons.org/ai/events/STH_terra_nova_event.5.md) (`STH_terra_nova_event.5`)
- [Terra Nova](https://www.stnewhorizons.org/ai/events/STH_terra_nova_event.6.md) (`STH_terra_nova_event.6`)

## Triggered By (1)

Events that fire this event:

- [Terra Nova](https://www.stnewhorizons.org/ai/events/STH_terra_nova_event.1.md) (`STH_terra_nova_event.1`) - via option 2 "Assemble an away team."

## Triggers (3)

Events this event fires:

- [Terra Nova](https://www.stnewhorizons.org/ai/events/STH_terra_nova_event.4.md) (`STH_terra_nova_event.4`) - from option 1
- [Terra Nova](https://www.stnewhorizons.org/ai/events/STH_terra_nova_event.5.md) (`STH_terra_nova_event.5`) - from option 1
- [Terra Nova](https://www.stnewhorizons.org/ai/events/STH_terra_nova_event.6.md) (`STH_terra_nova_event.6`) - from option 1

## Event Chain

Part of a chain of 19 events linked by triggering. Chain start: [The Lost Colony](https://www.stnewhorizons.org/ai/events/STH_terra_nova_event.10.md) (`STH_terra_nova_event.10`); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [The Lost Colony](https://www.stnewhorizons.org/ai/events/STH_terra_nova_event.10.md) (`STH_terra_nova_event.10`)
- depth 1: [Terra Nova](https://www.stnewhorizons.org/ai/events/STH_terra_nova_event.1.md) (`STH_terra_nova_event.1`)
- depth 2: [Terra Nova](https://www.stnewhorizons.org/ai/events/STH_terra_nova_event.3.md) (`STH_terra_nova_event.3`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
