# STH_gomtuu.101

- **Type:** Event
- **ID:** `STH_gomtuu.101`
- **Listed in:** [Events > STH_gomtuu](https://www.stnewhorizons.org/ai/events/groups/sth-gomtuu.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_gomtuu&selectedEvent=STH_gomtuu.101](https://www.stnewhorizons.org/events.html?namespace=STH_gomtuu&selectedEvent=STH_gomtuu.101)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_gomtuu` (faction: generic, category: misc, 34 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_gomtuu_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set global flag *"sth_gomtuu_rampage"*
- **Target "gomtuu country":**
  - **Set Faction Hostility:**
    - Become hostile towards yes
- **Queue Actions:**
  - **Find Closest Planet:**
    - **Found Planet:**
      - Move To: THIS
  - **Effect:**
    - Id: STH Gomtuu.101.Effect.1
    - Set Fleet Bombardment Stance: Use Stone of Gol

## Triggered By (1)

Events that fire this event:

- [Gomtuu Returns](https://www.stnewhorizons.org/ai/events/STH_gomtuu.25.md) (`STH_gomtuu.25`) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 22 events linked by triggering. Chain start: [`STH_gomtuu.7`](https://www.stnewhorizons.org/ai/events/STH_gomtuu.7.md); this event is at depth 5.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_gomtuu.7`](https://www.stnewhorizons.org/ai/events/STH_gomtuu.7.md)
- depth 1: [Tin Man found safe](https://www.stnewhorizons.org/ai/events/STH_gomtuu.8.md) (`STH_gomtuu.8`)
- depth 2: [Gomtuu seeks revenge](https://www.stnewhorizons.org/ai/events/STH_gomtuu.19.md) (`STH_gomtuu.19`)
- depth 3: [`STH_gomtuu.29`](https://www.stnewhorizons.org/ai/events/STH_gomtuu.29.md)
- depth 4: [Gomtuu Returns](https://www.stnewhorizons.org/ai/events/STH_gomtuu.25.md) (`STH_gomtuu.25`)
- depth 5: [`STH_gomtuu.101`](https://www.stnewhorizons.org/ai/events/STH_gomtuu.101.md) <- **this event**

## Flags set by this event

`sth_gomtuu_rampage`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
