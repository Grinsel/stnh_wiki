# STH_fix.133

- **Type:** Event
- **ID:** `STH_fix.133`
- **Listed in:** [Events > STH_fix](groups/sth-fix.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_fix&selectedEvent=STH_fix.133](https://www.stnewhorizons.org/events.html?namespace=STH_fix&selectedEvent=STH_fix.133)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_fix` (faction: generic, category: misc, 241 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_fixes.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned ship:**
  - **Where:**
    - Ship class is **Military Ship**
    - The leader exists
  - **Weights:**
    - `base = 1`
    - **Modifier:**
      - `add = 10000`
      - The leader exists
      - **The leader:**
        - Has trait **Beacon of Kahless**
  - Trigger event [STH_galactic_war.131](STH_galactic_war.131.md)

## Triggers (1)

Events this event fires:

- [Ship of the Dead recovered](STH_galactic_war.131.md) (`STH_galactic_war.131`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 31 events linked by triggering. Chain start: [`STH_fix.133`](STH_fix.133.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_fix.133`](STH_fix.133.md) <- **this event**
- depth 1: [Ship of the Dead recovered](STH_galactic_war.131.md) (`STH_galactic_war.131`)
- depth 2: [`STH_galactic_war.102`](STH_galactic_war.102.md)
- depth 3: [Contact lost with remote relay station](STH_galactic_war.108.md) (`STH_galactic_war.108`)
- depth 3: [The Beacon of Kahless](STH_galactic_war.126.md) (`STH_galactic_war.126`)
- depth 4: [Binary Stars](STH_galactic_war.109.md) (`STH_galactic_war.109`)
- depth 4: [The Beacon of Kahless](STH_galactic_war.127.md) (`STH_galactic_war.127`)
- depth 5: [The Vulcan Hello](STH_galactic_war.110.md) (`STH_galactic_war.110`)
- depth 5: [Contact lost with remote relay station](STH_galactic_war.128.md) (`STH_galactic_war.128`)
- depth 6: [Battle of the Binary Stars](STH_galactic_war.111.md) (`STH_galactic_war.111`)
- depth 6: [Battle of the Binary Stars](STH_galactic_war.129.md) (`STH_galactic_war.129`)
- depth 7: [Skirmish between Klingon and Federation Forces](STH_galactic_war.112.md) (`STH_galactic_war.112`)
- depth 7: [Battle of the Binary Stars](STH_galactic_war.113.md) (`STH_galactic_war.113`)
- depth 7: [Battle of the Binary Stars](STH_galactic_war.114.md) (`STH_galactic_war.114`)
- depth 7: [Fleets flock to T'Kuvma](STH_galactic_war.115.md) (`STH_galactic_war.115`)
- depth 7: [Klingons Declare War](STH_galactic_war.130.md) (`STH_galactic_war.130`)
- depth 8: [`STH_galactic_war.116`](STH_galactic_war.116.md)
- depth 8: [Remain Klingon](STH_galactic_war.121.md) (`STH_galactic_war.121`)
- depth 9: [Klingons Declare War](STH_galactic_war.122.md) (`STH_galactic_war.122`)
- depth 9: [Klingons Back Down](STH_galactic_war.123.md) (`STH_galactic_war.123`)
- depth 9: [`STH_galactic_war.136`](STH_galactic_war.136.md)
- depth 2: [An audiance with the House of T'Kuvma](STH_galactic_war.101.md) (`STH_galactic_war.101`)
- depth 3: [`STH_galactic_war.100`](STH_galactic_war.100.md)
- depth 4: [`STH_galactic_war.107`](STH_galactic_war.107.md)
- depth 5: [The House of T'Kuvma](STH_galactic_war.103.md) (`STH_galactic_war.103`)
- depth 6: [T'Kuvma Rebels](STH_galactic_war.104.md) (`STH_galactic_war.104`)
- depth 6: [T'Kuvma Executed](STH_galactic_war.106.md) (`STH_galactic_war.106`)
- depth 9: [`STH_galactic_war.117`](STH_galactic_war.117.md)
- depth 9: [`STH_galactic_war.119`](STH_galactic_war.119.md)
- depth 10: [T'Kuvma Defeated](STH_galactic_war.118.md) (`STH_galactic_war.118`)
- depth 10: [Federation Loses](STH_galactic_war.120.md) (`STH_galactic_war.120`)

---

[Events index](index.md) | [All areas](../index.md)
