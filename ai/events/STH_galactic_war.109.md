# Binary Stars

- **Type:** Event
- **ID:** `STH_galactic_war.109`
- **Listed in:** [Events > STH_galactic_war](https://www.stnewhorizons.org/ai/events/groups/sth-galactic-war.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_galactic_war&selectedEvent=STH_galactic_war.109](https://www.stnewhorizons.org/events.html?namespace=STH_galactic_war&selectedEvent=STH_galactic_war.109)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_galactic_war` (faction: generic, category: war, 103 events)
- **Title:** Binary Stars (text key `STH_galactic_war.109.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_battle_binary_1` ([image](https://www.stnewhorizons.org/pictures/battle_of_the_binary_1.webp))
- **Source file:** `STH_galactic_war_events.txt`

## Description

\[battle_binary_leader_selected.GetName\] has reported back in from Eagle-12 with concerning news, on investigating the relay it appears that the equipment was deliberately targeted by disruptor weaponary, the station is completely inoperable and will need to be replaced. Recommend we investigate further.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"klingon_empire"* is set
  - **Set Closed Borders:**
    - Who: Event Target:United Federation Of Planets
    - Status: **no**
    - +5 Forced
- **Pick a random country:**
  - **Where:**
    - Country flag *"united_federation_of_planets"* is set
  - **Set Closed Borders:**
    - Who: Event Target:Klingon Empire
    - Status: **no**
    - +5 Forced

## Options (1)

1. Investigate damage.

## Option 1 of 1: Investigate damage.

Button text key: `STH_galactic_war.109.a`

### Effects

- Trigger event [STH_galactic_war.110](https://www.stnewhorizons.org/ai/events/STH_galactic_war.110.md) after 1 days (random delay up to 2 days)

### Triggers events

- [The Vulcan Hello](https://www.stnewhorizons.org/ai/events/STH_galactic_war.110.md) (`STH_galactic_war.110`)

## Triggered By (1)

Events that fire this event:

- [Contact lost with remote relay station](https://www.stnewhorizons.org/ai/events/STH_galactic_war.108.md) (`STH_galactic_war.108`) - via option 6 "Dispatch \[battle_binary_leader_1.GetName\].", option 7 "Dispatch \[battle_binary_leader_2.GetName\].", option 8 "Dispatch \[battle_binary_leader_3.GetName\].", option 9 "Dispatch \[battle_binary_leader_4.GetName\].", option 10 "Dispatch \[battle_binary_leader_5.GetName\].", option 11 "Dispatch Leader."

## Triggers (1)

Events this event fires:

- [The Vulcan Hello](https://www.stnewhorizons.org/ai/events/STH_galactic_war.110.md) (`STH_galactic_war.110`) - from option 1

## Event Chain

Part of a chain of 31 events linked by triggering. Chain start: [`STH_fix.133`](https://www.stnewhorizons.org/ai/events/STH_fix.133.md); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_fix.133`](https://www.stnewhorizons.org/ai/events/STH_fix.133.md)
- depth 1: [Ship of the Dead recovered](https://www.stnewhorizons.org/ai/events/STH_galactic_war.131.md) (`STH_galactic_war.131`)
- depth 2: [`STH_galactic_war.102`](https://www.stnewhorizons.org/ai/events/STH_galactic_war.102.md)
- depth 3: [Contact lost with remote relay station](https://www.stnewhorizons.org/ai/events/STH_galactic_war.108.md) (`STH_galactic_war.108`)
- depth 4: [Binary Stars](https://www.stnewhorizons.org/ai/events/STH_galactic_war.109.md) (`STH_galactic_war.109`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
