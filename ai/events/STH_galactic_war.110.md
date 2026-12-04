# The Vulcan Hello

- **Type:** Event
- **ID:** `STH_galactic_war.110`
- **Listed in:** [Events > STH_galactic_war](https://www.stnewhorizons.org/ai/events/groups/sth-galactic-war.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_galactic_war&selectedEvent=STH_galactic_war.110](https://www.stnewhorizons.org/events.html?namespace=STH_galactic_war&selectedEvent=STH_galactic_war.110)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_galactic_war` (faction: generic, category: war, 103 events)
- **Title:** The Vulcan Hello (text key `STH_galactic_war.110.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_battle_binary_1` ([image](https://www.stnewhorizons.org/pictures/battle_of_the_binary_1.webp))
- **Source file:** `STH_galactic_war_events.txt`

## Description

Having left the safety of their ship \[battle_binary_leader_selected.GetName\] entered the asteroid field around the Binary Stars to investigate who or what caused the damage to the probe, the mission was progressing smoothly until another contact entered the location. Armed only with a long sleek metallic sword the intruder attacked \[battle_binary_leader_selected.GetName\]. Barely escaping with their lives the Captain was able to identify their attackers as...

## Options (1)

1. Klingons.

## Option 1 of 1: Klingons.

Button text key: `STH_galactic_war.110.a`

### Effects

- Trigger event [STH_galactic_war.111](https://www.stnewhorizons.org/ai/events/STH_galactic_war.111.md) after 2 days (random delay up to 5 days)

### Triggers events

- [Battle of the Binary Stars](https://www.stnewhorizons.org/ai/events/STH_galactic_war.111.md) (`STH_galactic_war.111`)

## Triggered By (1)

Events that fire this event:

- [Binary Stars](https://www.stnewhorizons.org/ai/events/STH_galactic_war.109.md) (`STH_galactic_war.109`) - via option 1 "Investigate damage."

## Triggers (1)

Events this event fires:

- [Battle of the Binary Stars](https://www.stnewhorizons.org/ai/events/STH_galactic_war.111.md) (`STH_galactic_war.111`) - from option 1

## Event Chain

Part of a chain of 31 events linked by triggering. Chain start: [`STH_fix.133`](https://www.stnewhorizons.org/ai/events/STH_fix.133.md); this event is at depth 5.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_fix.133`](https://www.stnewhorizons.org/ai/events/STH_fix.133.md)
- depth 1: [Ship of the Dead recovered](https://www.stnewhorizons.org/ai/events/STH_galactic_war.131.md) (`STH_galactic_war.131`)
- depth 2: [`STH_galactic_war.102`](https://www.stnewhorizons.org/ai/events/STH_galactic_war.102.md)
- depth 3: [Contact lost with remote relay station](https://www.stnewhorizons.org/ai/events/STH_galactic_war.108.md) (`STH_galactic_war.108`)
- depth 4: [Binary Stars](https://www.stnewhorizons.org/ai/events/STH_galactic_war.109.md) (`STH_galactic_war.109`)
- depth 5: [The Vulcan Hello](https://www.stnewhorizons.org/ai/events/STH_galactic_war.110.md) (`STH_galactic_war.110`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
