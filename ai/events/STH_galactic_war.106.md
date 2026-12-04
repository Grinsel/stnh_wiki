# T'Kuvma Executed

- **Type:** Event
- **ID:** `STH_galactic_war.106`
- **Listed in:** [Events > STH_galactic_war](https://www.stnewhorizons.org/ai/events/groups/sth-galactic-war.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_galactic_war&selectedEvent=STH_galactic_war.106](https://www.stnewhorizons.org/events.html?namespace=STH_galactic_war&selectedEvent=STH_galactic_war.106)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_galactic_war` (faction: generic, category: war, 103 events)
- **Title:** T'Kuvma Executed (text key `STH_galactic_war.106.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_klingon_ship_of_the_dead_2` ([image](https://www.stnewhorizons.org/pictures/kdf_ship_dead_2.webp))
- **Source file:** `STH_galactic_war_events.txt`

## Description

Our operatives have successfully executed the traitor T'Kuvma ending his heretical views and his challenge to the Empire.

## Trigger Conditions

The event can only fire if:

- Global flag *"galactic_war_YES"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"tkuvma_defeated"*

## Options (1)

1. Glory to the Empire.

## Option 1 of 1: Glory to the Empire.

Button text key: `STH_galactic_war.106.a`

### Effects

- Gain Influence +150, Unity +200
- **Add Tech Progress:**
  - Tech: The Ship of the Dead
  - +0.9 Progress
- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"house_of_tkuvma_tkuvmaLeader"* is set
  - **Kill leader:**
    - Show Notification: **yes**

## Triggered By (1)

Events that fire this event:

- [The House of T'Kuvma](https://www.stnewhorizons.org/ai/events/STH_galactic_war.103.md) (`STH_galactic_war.103`) - via option 4 "Kill the heretic."

## Event Chain

Part of a chain of 31 events linked by triggering. Chain start: [`STH_fix.133`](https://www.stnewhorizons.org/ai/events/STH_fix.133.md); this event is at depth 6.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_fix.133`](https://www.stnewhorizons.org/ai/events/STH_fix.133.md)
- depth 1: [Ship of the Dead recovered](https://www.stnewhorizons.org/ai/events/STH_galactic_war.131.md) (`STH_galactic_war.131`)
- depth 2: [`STH_galactic_war.102`](https://www.stnewhorizons.org/ai/events/STH_galactic_war.102.md)
- depth 3: [Contact lost with remote relay station](https://www.stnewhorizons.org/ai/events/STH_galactic_war.108.md) (`STH_galactic_war.108`)
- depth 4: [`STH_galactic_war.107`](https://www.stnewhorizons.org/ai/events/STH_galactic_war.107.md)
- depth 5: [The House of T'Kuvma](https://www.stnewhorizons.org/ai/events/STH_galactic_war.103.md) (`STH_galactic_war.103`)
- depth 6: [T'Kuvma Executed](https://www.stnewhorizons.org/ai/events/STH_galactic_war.106.md) (`STH_galactic_war.106`) <- **this event**

## Flags set by this event

`tkuvma_defeated`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
