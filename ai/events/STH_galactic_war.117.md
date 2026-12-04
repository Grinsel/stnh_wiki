# STH_galactic_war.117

- **Type:** Event
- **ID:** `STH_galactic_war.117`
- **Listed in:** [Events > STH_galactic_war](https://www.stnewhorizons.org/ai/events/groups/sth-galactic-war.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_galactic_war&selectedEvent=STH_galactic_war.117](https://www.stnewhorizons.org/events.html?namespace=STH_galactic_war&selectedEvent=STH_galactic_war.117)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_galactic_war` (faction: generic, category: war, 103 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_galactic_war_events.txt`

## Trigger Conditions

The event can only fire if:

- Global flag *"STH_canon_mode_on"* is set
- Global flag *"battle_of_the_binary"* is set
- **FROM:**
  - Leader flag *"tkuvmaLeader"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"klingon_empire"* is set
  - Set country flag *"tkuvma_killed"*
  - Trigger event [STH_galactic_war.121](https://www.stnewhorizons.org/ai/events/STH_galactic_war.121.md) after 4 days
- **Pick a random country:**
  - **Where:**
    - Country flag *"united_federation_of_planets"* is set
  - Set country flag *"tkuvma_killed"*
  - Trigger event [STH_galactic_war.118](https://www.stnewhorizons.org/ai/events/STH_galactic_war.118.md) after 1 days
  - **Pick a random owned leader:**
    - **Where:**
      - Has trait **Repair Mission**
    - Lose trait: **Committed**
    - Remove leader flag *"battle_binary_leader_selected"*

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_leader_death`

## Triggers (2)

Events this event fires:

- [T'Kuvma Defeated](https://www.stnewhorizons.org/ai/events/STH_galactic_war.118.md) (`STH_galactic_war.118`) - from the event's own effects (not a specific option)
- [Remain Klingon](https://www.stnewhorizons.org/ai/events/STH_galactic_war.121.md) (`STH_galactic_war.121`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 31 events linked by triggering. Chain start: [`STH_fix.133`](https://www.stnewhorizons.org/ai/events/STH_fix.133.md); this event is at depth 9.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_fix.133`](https://www.stnewhorizons.org/ai/events/STH_fix.133.md)
- depth 1: [Ship of the Dead recovered](https://www.stnewhorizons.org/ai/events/STH_galactic_war.131.md) (`STH_galactic_war.131`)
- depth 2: [`STH_galactic_war.102`](https://www.stnewhorizons.org/ai/events/STH_galactic_war.102.md)
- depth 3: [The Beacon of Kahless](https://www.stnewhorizons.org/ai/events/STH_galactic_war.126.md) (`STH_galactic_war.126`)
- depth 4: [The Beacon of Kahless](https://www.stnewhorizons.org/ai/events/STH_galactic_war.127.md) (`STH_galactic_war.127`)
- depth 5: [Contact lost with remote relay station](https://www.stnewhorizons.org/ai/events/STH_galactic_war.128.md) (`STH_galactic_war.128`)
- depth 6: [Battle of the Binary Stars](https://www.stnewhorizons.org/ai/events/STH_galactic_war.129.md) (`STH_galactic_war.129`)
- depth 7: [Fleets flock to T'Kuvma](https://www.stnewhorizons.org/ai/events/STH_galactic_war.115.md) (`STH_galactic_war.115`)
- depth 8: [Remain Klingon](https://www.stnewhorizons.org/ai/events/STH_galactic_war.121.md) (`STH_galactic_war.121`)
- depth 9: [`STH_galactic_war.117`](https://www.stnewhorizons.org/ai/events/STH_galactic_war.117.md) <- **this event**

## Flags set by this event

`tkuvma_killed`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
