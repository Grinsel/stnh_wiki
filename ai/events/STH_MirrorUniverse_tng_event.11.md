# A Mirror Reforged

- **Type:** Event
- **ID:** `STH_MirrorUniverse_tng_event.11`
- **Listed in:** [Events > STH_MirrorUniverse_tng_event](https://www.stnewhorizons.org/ai/events/groups/sth-mirroruniverse-tng-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_tng_event&selectedEvent=STH_MirrorUniverse_tng_event.11](https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_tng_event&selectedEvent=STH_MirrorUniverse_tng_event.11)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_MirrorUniverse_tng_event` (faction: mirror, category: misc, 44 events)
- **Title:** A Mirror Reforged (text key `STH_MirrorUniverse_tng_event.11.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `terran_room` ([image](https://www.stnewhorizons.org/pictures/terran_room.webp))
- **Source file:** `STH_MirrorUniverse_tng_events.txt`

## Description

Emperor! Our foes see us as weak, defeated and a people shattered, and enslaved, but I say we are Terrans of the lineage of Sato, Georgiou & Burnham, if we rise and call the red banner of the Empire as our standard then all loyal Terran's will answer the call and rise up!

Do this and we will be reborn, fail to listen and you will doom us all.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"terran_hero_of_old"* is set
  - Remember this as target *"terran_hero_of_old"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"talarian_republic"* is set
    - Is AI-controlled
    - Is at peace
  - Trigger event [STH_MirrorUniverse_tng_event.25](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.25.md) after 10 days (random delay up to 5 days)

## Options (2)

1. Long Live the Empire!
2. Remove this fool from my sight.

## Option 1 of 2: Long Live the Empire!

Button text key: `STH_MirrorUniverse_tng_event.11.a`

### Effects

- Set Empire Name: Terran Empire
- **Change Country Flag:**
  - **Icon:**
    - Category: Trek
    - File: TerranEmpire.Dds
  - **Background:**
    - Category: Backgrounds
    - File: 00 Solid.Dds
  - **Colors:**
    - red
    - black
    - null
    - null
- ***Behind the scenes:***
  - Trigger event [STH_MirrorUniverse_tng_event.13](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.13.md) after 2 days (random delay up to 1 days)
  - Trigger event [STH_MirrorUniverse_tng_event.15](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.15.md) after 15 days (random delay up to 5 days)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 10`

### Triggers events

- [The Terran Empire Reborn](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.13.md) (`STH_MirrorUniverse_tng_event.13`)
- [Long Live the Empire!](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.15.md) (`STH_MirrorUniverse_tng_event.15`)

## Option 2 of 2: Remove this fool from my sight.

Button text key: `STH_MirrorUniverse_tng_event.11.b`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_MirrorUniverse_tng_event.12](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.12.md) after 15 days (random delay up to 5 days)

### Triggers events

- [Empire in revolt!](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.12.md) (`STH_MirrorUniverse_tng_event.12`)

## Triggered By (2)

Events that fire this event:

- [The ISS Charon](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.8.md) (`STH_MirrorUniverse_tng_event.8`) - via option 1 "Recover the ship.", option 2 "Abandon the ship."
- [The Vengeance](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.9.md) (`STH_MirrorUniverse_tng_event.9`) - via option 1 "Recover the ship.", option 2 "Abandon the ship."

## Triggers (4)

Events this event fires:

- [Empire in revolt!](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.12.md) (`STH_MirrorUniverse_tng_event.12`) - from option 2
- [The Terran Empire Reborn](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.13.md) (`STH_MirrorUniverse_tng_event.13`) - from option 1
- [Long Live the Empire!](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.15.md) (`STH_MirrorUniverse_tng_event.15`) - from option 1
- [`STH_MirrorUniverse_tng_event.25`](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.25.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 9.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng_mu.11`](https://www.stnewhorizons.org/ai/events/STH_tng_mu.11.md)
- depth 4: [Mysterious Contact](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.1.md) (`STH_MirrorUniverse_tng_event.1`)
- depth 5: [`STH_MirrorUniverse_tng_event.2`](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.2.md)
- depth 6: [Admiral Kirk!](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.3.md) (`STH_MirrorUniverse_tng_event.3`)
- depth 7: [Lost Relic of the Empire](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.7.md) (`STH_MirrorUniverse_tng_event.7`)
- depth 8: [The ISS Charon](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.8.md) (`STH_MirrorUniverse_tng_event.8`)
- depth 9: [A Mirror Reforged](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.11.md) (`STH_MirrorUniverse_tng_event.11`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
