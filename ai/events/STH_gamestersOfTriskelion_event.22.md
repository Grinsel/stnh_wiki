# The Gamesters of Triskelion

- **Type:** Event
- **ID:** `STH_gamestersOfTriskelion_event.22`
- **Listed in:** [Events > STH_gamestersOfTriskelion_event](https://www.stnewhorizons.org/ai/events/groups/sth-gamestersoftriskelion-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_gamestersOfTriskelion_event&selectedEvent=STH_gamestersOfTriskelion_event.22](https://www.stnewhorizons.org/events.html?namespace=STH_gamestersOfTriskelion_event&selectedEvent=STH_gamestersOfTriskelion_event.22)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_gamestersOfTriskelion_event` (faction: generic, category: anomaly, 22 events)
- **Title:** The Gamesters of Triskelion (text key `STH_gamestersOfTriskelion_event.22.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `sth_GFX_evt_gamestersOfTriskelion4` ([image](https://www.stnewhorizons.org/pictures/gamestersOfTriskelion4.webp))
- **Source file:** `STH_anomaly_gamestersOfTriskelion.txt`

## Description

'Now let me tell you about the game of Chula', \[triskelion_enslaved_leader.GetName\] says to the three brains, before talking at length on the thrill of the game and the gambling it entails.

With each additional detail the brains voice murmurs of approval until at last one lights up and demands to initiate the trade of the crew's freedom for the installation of a fully equipped Chula table.

Captain \[triskelion_enslaved_leader.GetName\] agrees and a communications link to the ship is established, where the details of detail of the trade is confirmed.

The crew is transported off of Triskelion and back to the mineral survey site on \[triskelion_original_planet.GetName\], where a series of packaged boxes full of Chula equipment are transported back to Triskelion.

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `STH_gamestersOfTriskelion_event.22.a`

### Effects

- Huge Fixed Influence Reward: **yes**
- **Pick a random owned fleet:**
  - **Where:**
    - Fleet flag *"triskelion_fleet"* is set
  - Set Leader: Triskelion Enslaved Leader

## Triggered By (1)

Events that fire this event:

- [The Gamesters of Triskelion](https://www.stnewhorizons.org/ai/events/STH_gamestersOfTriskelion_event.19.md) (`STH_gamestersOfTriskelion_event.19`) - via option 3 "Have you ever heard of 'Chula'?"

## Event Chain

Part of a chain of 20 events linked by triggering. Chain start: [The Gamesters of Triskelion](https://www.stnewhorizons.org/ai/events/STH_gamestersOfTriskelion_event.3.md) (`STH_gamestersOfTriskelion_event.3`); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [The Gamesters of Triskelion](https://www.stnewhorizons.org/ai/events/STH_gamestersOfTriskelion_event.3.md) (`STH_gamestersOfTriskelion_event.3`)
- depth 1: [The Gamesters of Triskelion](https://www.stnewhorizons.org/ai/events/STH_gamestersOfTriskelion_event.4.md) (`STH_gamestersOfTriskelion_event.4`)
- depth 2: [The Gamesters of Triskelion](https://www.stnewhorizons.org/ai/events/STH_gamestersOfTriskelion_event.7.md) (`STH_gamestersOfTriskelion_event.7`)
- depth 3: [The Gamesters of Triskelion](https://www.stnewhorizons.org/ai/events/STH_gamestersOfTriskelion_event.19.md) (`STH_gamestersOfTriskelion_event.19`)
- depth 4: [The Gamesters of Triskelion](https://www.stnewhorizons.org/ai/events/STH_gamestersOfTriskelion_event.22.md) (`STH_gamestersOfTriskelion_event.22`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
