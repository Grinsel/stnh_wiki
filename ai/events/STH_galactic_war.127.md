# The Beacon of Kahless

- **Type:** Event
- **ID:** `STH_galactic_war.127`
- **Listed in:** [Events > STH_galactic_war](https://www.stnewhorizons.org/ai/events/groups/sth-galactic-war.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_galactic_war&selectedEvent=STH_galactic_war.127](https://www.stnewhorizons.org/events.html?namespace=STH_galactic_war&selectedEvent=STH_galactic_war.127)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_galactic_war` (faction: generic, category: war, 103 events)
- **Title:** The Beacon of Kahless (text key `STH_galactic_war.127.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_battle_binary_1` ([image](https://www.stnewhorizons.org/pictures/battle_of_the_binary_1.webp))
- **Source file:** `STH_galactic_war_events.txt`

## Description

The Beacon of Kahless has been lit by House T'Kuvma. The glorious light shines across the galaxy signalling other Houses to join T'Kuvma in his crusade to purify the Klingon Empire. Warriors across the Empire are eager to seek glory and victory against the Federation.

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

1. Light the Beacon.

## Option 1 of 1: Light the Beacon.

Button text key: `STH_galactic_war.127.a`

### Effects

- **Pick a random country:**
  - **Where:**
    - Country flag *"united_federation_of_planets"* is set
  - Trigger event [STH_galactic_war.128](https://www.stnewhorizons.org/ai/events/STH_galactic_war.128.md) after 3 days

### Triggers events

- [Contact lost with remote relay station](https://www.stnewhorizons.org/ai/events/STH_galactic_war.128.md) (`STH_galactic_war.128`)

## Triggered By (1)

Events that fire this event:

- [The Beacon of Kahless](https://www.stnewhorizons.org/ai/events/STH_galactic_war.126.md) (`STH_galactic_war.126`) - via option 1 "For the glory of Kahless.", option 2 "For the glory of Kahless."

## Triggers (1)

Events this event fires:

- [Contact lost with remote relay station](https://www.stnewhorizons.org/ai/events/STH_galactic_war.128.md) (`STH_galactic_war.128`) - from option 1

## Event Chain

Part of a chain of 31 events linked by triggering. Chain start: [`STH_fix.133`](https://www.stnewhorizons.org/ai/events/STH_fix.133.md); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_fix.133`](https://www.stnewhorizons.org/ai/events/STH_fix.133.md)
- depth 1: [Ship of the Dead recovered](https://www.stnewhorizons.org/ai/events/STH_galactic_war.131.md) (`STH_galactic_war.131`)
- depth 2: [`STH_galactic_war.102`](https://www.stnewhorizons.org/ai/events/STH_galactic_war.102.md)
- depth 3: [The Beacon of Kahless](https://www.stnewhorizons.org/ai/events/STH_galactic_war.126.md) (`STH_galactic_war.126`)
- depth 4: [The Beacon of Kahless](https://www.stnewhorizons.org/ai/events/STH_galactic_war.127.md) (`STH_galactic_war.127`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
