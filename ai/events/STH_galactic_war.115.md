# Fleets flock to T'Kuvma

- **Type:** Event
- **ID:** `STH_galactic_war.115`
- **Listed in:** [Events > STH_galactic_war](https://www.stnewhorizons.org/ai/events/groups/sth-galactic-war.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_galactic_war&selectedEvent=STH_galactic_war.115](https://www.stnewhorizons.org/events.html?namespace=STH_galactic_war&selectedEvent=STH_galactic_war.115)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_galactic_war` (faction: generic, category: war, 103 events)
- **Title:** Fleets flock to T'Kuvma (text key `STH_galactic_war.115.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_battle_binary_2` ([image](https://www.stnewhorizons.org/pictures/battle_of_the_binary_2.webp))
- **Source file:** `STH_galactic_war_events.txt`

## Description

The Beacon of Kahless has been lit signalling other Houses to join T'Kuvma in his crusade to purify the Klingon Empire. Warriors across the Empire are eager to seek glory and victory against the Federation.

## Options (1)

1. Remain Klingon.

## Option 1 of 1: Remain Klingon.

Button text key: `STH_galactic_war.115.a`

### Effects

- Trigger event [STH_galactic_war.121](https://www.stnewhorizons.org/ai/events/STH_galactic_war.121.md) after 20 days

### Triggers events

- [Remain Klingon](https://www.stnewhorizons.org/ai/events/STH_galactic_war.121.md) (`STH_galactic_war.121`)

## Triggered By (2)

Events that fire this event:

- [Battle of the Binary Stars](https://www.stnewhorizons.org/ai/events/STH_galactic_war.114.md) (`STH_galactic_war.114`) - via option 1 "Battle Stations!"
- [Battle of the Binary Stars](https://www.stnewhorizons.org/ai/events/STH_galactic_war.129.md) (`STH_galactic_war.129`) - via option 1 "Understood."

## Triggers (1)

Events this event fires:

- [Remain Klingon](https://www.stnewhorizons.org/ai/events/STH_galactic_war.121.md) (`STH_galactic_war.121`) - from option 1

## Event Chain

Part of a chain of 31 events linked by triggering. Chain start: [`STH_fix.133`](https://www.stnewhorizons.org/ai/events/STH_fix.133.md); this event is at depth 7.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_fix.133`](https://www.stnewhorizons.org/ai/events/STH_fix.133.md)
- depth 1: [Ship of the Dead recovered](https://www.stnewhorizons.org/ai/events/STH_galactic_war.131.md) (`STH_galactic_war.131`)
- depth 2: [`STH_galactic_war.102`](https://www.stnewhorizons.org/ai/events/STH_galactic_war.102.md)
- depth 3: [The Beacon of Kahless](https://www.stnewhorizons.org/ai/events/STH_galactic_war.126.md) (`STH_galactic_war.126`)
- depth 4: [The Beacon of Kahless](https://www.stnewhorizons.org/ai/events/STH_galactic_war.127.md) (`STH_galactic_war.127`)
- depth 5: [Contact lost with remote relay station](https://www.stnewhorizons.org/ai/events/STH_galactic_war.128.md) (`STH_galactic_war.128`)
- depth 6: [Battle of the Binary Stars](https://www.stnewhorizons.org/ai/events/STH_galactic_war.129.md) (`STH_galactic_war.129`)
- depth 7: [Fleets flock to T'Kuvma](https://www.stnewhorizons.org/ai/events/STH_galactic_war.115.md) (`STH_galactic_war.115`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
