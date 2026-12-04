# The Gamesters of Triskelion

- **Type:** Event
- **ID:** `STH_gamestersOfTriskelion_event.13`
- **Listed in:** [Events > STH_gamestersOfTriskelion_event](https://www.stnewhorizons.org/ai/events/groups/sth-gamestersoftriskelion-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_gamestersOfTriskelion_event&selectedEvent=STH_gamestersOfTriskelion_event.13](https://www.stnewhorizons.org/events.html?namespace=STH_gamestersOfTriskelion_event&selectedEvent=STH_gamestersOfTriskelion_event.13)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_gamestersOfTriskelion_event` (faction: generic, category: anomaly, 22 events)
- **Title:** The Gamesters of Triskelion (text key `STH_gamestersOfTriskelion_event.13.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `sth_GFX_evt_gamestersOfTriskelion5` ([image](https://www.stnewhorizons.org/pictures/gamestersOfTriskelion5.webp))
- **Source file:** `STH_anomaly_gamestersOfTriskelion.txt`

## Description

Several more days pass before the Master Thrall returns and leads Captain \[triskelion_enslaved_leader.GetName\] and \[triskelion_enslaved_leader.GetHerHis\] crew to the enormous colosseum in the centre of the city. The many thousands of seats are empty but for three glowing orbs equally spaced throughout the circle of the building, while hundreds of the alien guards stand to attention around the centre.

A gong is sounded and aliens of many races pour into the arena, screaming as they run unarmed toward the away team.

The two groups clash in hand to hand combat, \[triskelion_enslaved_leader.GetName\] and \[triskelion_enslaved_leader.GetHerHis\] team outnumbered two to one. The fight is bloody and vicious.

The away team manage to incapacitate the majority of their attackers, before a second gong is rung and a new wave of aliens enters the arena. Exhausted but determined, the away team whittle the second wave down one by one until at last only they remain standing.

The furthest of the great glowing orbs illuminates and the voice of a Provider fills the air:

'You have performed well. We will honour our agreement now.' A flash of light fills the colosseum and the away team disappears.

Captain \[triskelion_enslaved_leader.GetName\] awakens in the middle of the mineral survey campsite on \[triskelion_original_planet.GetName\], \[triskelion_enslaved_leader.GetHerHis\] communicator chiming with a message from the ship.

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `STH_gamestersOfTriskelion_event.13.a`

### Effects

- Huge Fixed Influence Reward: **yes**
- **Pick a random owned fleet:**
  - **Where:**
    - Fleet flag *"triskelion_fleet"* is set
  - Set Leader: Triskelion Enslaved Leader
- **Gain monthly resources (scaled):**
  - Resource: Society Research
  - `value = 48`
  - `min = 1000`
  - `max = 1000000`

## Triggered By (2)

Events that fire this event:

- [The Gamesters of Triskelion](https://www.stnewhorizons.org/ai/events/STH_gamestersOfTriskelion_event.11.md) (`STH_gamestersOfTriskelion_event.11`) - via option 1 "We shall fight."
- [The Gamesters of Triskelion](https://www.stnewhorizons.org/ai/events/STH_gamestersOfTriskelion_event.17.md) (`STH_gamestersOfTriskelion_event.17`) - via option 1 "We shall fight."

## Event Chain

Part of a chain of 20 events linked by triggering. Chain start: [The Gamesters of Triskelion](https://www.stnewhorizons.org/ai/events/STH_gamestersOfTriskelion_event.3.md) (`STH_gamestersOfTriskelion_event.3`); this event is at depth 6.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [The Gamesters of Triskelion](https://www.stnewhorizons.org/ai/events/STH_gamestersOfTriskelion_event.3.md) (`STH_gamestersOfTriskelion_event.3`)
- depth 1: [The Gamesters of Triskelion](https://www.stnewhorizons.org/ai/events/STH_gamestersOfTriskelion_event.4.md) (`STH_gamestersOfTriskelion_event.4`)
- depth 2: [The Gamesters of Triskelion](https://www.stnewhorizons.org/ai/events/STH_gamestersOfTriskelion_event.7.md) (`STH_gamestersOfTriskelion_event.7`)
- depth 3: [The Gamesters of Triskelion](https://www.stnewhorizons.org/ai/events/STH_gamestersOfTriskelion_event.14.md) (`STH_gamestersOfTriskelion_event.14`)
- depth 4: [The Gamesters of Triskelion](https://www.stnewhorizons.org/ai/events/STH_gamestersOfTriskelion_event.15.md) (`STH_gamestersOfTriskelion_event.15`)
- depth 5: [The Gamesters of Triskelion](https://www.stnewhorizons.org/ai/events/STH_gamestersOfTriskelion_event.17.md) (`STH_gamestersOfTriskelion_event.17`)
- depth 6: [The Gamesters of Triskelion](https://www.stnewhorizons.org/ai/events/STH_gamestersOfTriskelion_event.13.md) (`STH_gamestersOfTriskelion_event.13`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
