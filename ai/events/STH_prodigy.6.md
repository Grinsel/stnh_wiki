# Message from the Vau N'Akat

- **Type:** Event
- **ID:** `STH_prodigy.6`
- **Listed in:** [Events > STH_prodigy](https://www.stnewhorizons.org/ai/events/groups/sth-prodigy.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_prodigy&selectedEvent=STH_prodigy.6](https://www.stnewhorizons.org/events.html?namespace=STH_prodigy&selectedEvent=STH_prodigy.6)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_prodigy` (faction: generic, category: story, 89 events)
- **Title:** Message from the Vau N'Akat (text key `STH_prodigy.6.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Diplomatic:** Yes (diplomatic event window)
- **Location scope:** `root`
- **Picture:** `vaunakat_room` ([image](https://www.stnewhorizons.org/pictures/vaunakat_room.webp))
- **Source file:** `STH_prodigy_story_events.txt`

## Description

Starfleet, I am \[vau_nakat_order_leader.GetName\] of the Vau N'Akat, we see that you have returned to finish off what you started so many years ago! The civil war that you started nearly destroyed our world, but we prepared for your return and to inflict our revenge upon you and your \[prodigy_target_country.GetName\].

Captain \[prodigy_hero_leader.GetName\] you and your crew are now our prisoners and your vessel will become home to our 'Construct' a powerful weapon that will turn your ships against you as we wipe your people from the galaxy.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"vau_nakat_order"* is set
  - **Pick a random owned leader:**
    - Remember this as target *"vau_nakat_order_leader"*
- Remember this globally as target *"prodigy_target_country"*

## Options (4)

1. What is this Construct you mention?
2. What did we ever do to you?
3. Attempt an escape!
4. Accept their fate.

## Option 1 of 4: What is this Construct you mention?

Button text key: `STH_prodigy.6.a`

### Effects

- **Response text:** The Construct is a powerful weapon that will turn your own fleets against you.
- *Dialog only - no gameplay effects*

## Option 2 of 4: What did we ever do to you?

Button text key: `STH_prodigy.6.b`

### Effects

- **Response text:** One of your vessels arrived over our planet years ago, sparking a civil war that decimated Solum. no doubt part of your plans to weaken us ahead of a full scale invasion.
- *Dialog only - no gameplay effects*

## Option 3 of 4: Attempt an escape!

Button text key: `STH_prodigy.6.c`

### Effects

- **Response text:** Stop them!
- **Pick a random country:**
  - **Where:**
    - Country flag *"vau_nakat_order"* is set
  - Apply opinion modifier *"opinion_threat"* towards Target "prodigy target country"
- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **70:**
      - **Modifier:**
        - `factor = 10000`
        - Global flag *"STH_canon_mode_on"* is set
      - Trigger event [STH_prodigy.7](https://www.stnewhorizons.org/ai/events/STH_prodigy.7.md) after 5 days (random delay up to 2 days)
    - **30:**
      - Trigger event [STH_prodigy.8](https://www.stnewhorizons.org/ai/events/STH_prodigy.8.md) after 5 days (random delay up to 2 days)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 50`

### Triggers events

- [Protostar Escapes to far off Asteroid](https://www.stnewhorizons.org/ai/events/STH_prodigy.7.md) (`STH_prodigy.7`)
- [Protostar Explodes](https://www.stnewhorizons.org/ai/events/STH_prodigy.8.md) (`STH_prodigy.8`)

## Option 4 of 4: Accept their fate.

Button text key: `STH_prodigy.6.d`

### Effects

- **Response text:** STH Prodigy.6.D.Response
- **Target "prodigy hero leader":**
  - **Kill leader:**
    - Show Notification: **yes**
- ***Behind the scenes:***
  - Trigger event [STH_prodigy.9](https://www.stnewhorizons.org/ai/events/STH_prodigy.9.md) after 5 days (random delay up to 2 days)

### Triggers events

- [Protostar sent back to \[Root.GetName\]](https://www.stnewhorizons.org/ai/events/STH_prodigy.9.md) (`STH_prodigy.9`)

## Triggered By (1)

Events that fire this event:

- [Protostar crashes on Solum](https://www.stnewhorizons.org/ai/events/STH_prodigy.5.md) (`STH_prodigy.5`) - via option 1 "Where are we?"

## Triggers (3)

Events this event fires:

- [Protostar Escapes to far off Asteroid](https://www.stnewhorizons.org/ai/events/STH_prodigy.7.md) (`STH_prodigy.7`) - from option 3
- [Protostar Explodes](https://www.stnewhorizons.org/ai/events/STH_prodigy.8.md) (`STH_prodigy.8`) - from option 3
- [Protostar sent back to \[Root.GetName\]](https://www.stnewhorizons.org/ai/events/STH_prodigy.9.md) (`STH_prodigy.9`) - from option 4

## Event Chain

Part of a chain of 58 events linked by triggering. Chain start: [Special Project Completed](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.502.md) (`STH_minor_anomaly.502`); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Special Project Completed](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.502.md) (`STH_minor_anomaly.502`)
- depth 1: [First Contact](https://www.stnewhorizons.org/ai/events/action.1.md) (`action.1`)
- depth 2: [The Protostar arrives](https://www.stnewhorizons.org/ai/events/STH_prodigy.10.md) (`STH_prodigy.10`)
- depth 3: [Protostar sent back to \[Root.GetName\]](https://www.stnewhorizons.org/ai/events/STH_prodigy.9.md) (`STH_prodigy.9`)
- depth 4: [Message from the Vau N'Akat](https://www.stnewhorizons.org/ai/events/STH_prodigy.6.md) (`STH_prodigy.6`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
