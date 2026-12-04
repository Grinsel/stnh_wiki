# An alien ship is closing fast

- **Type:** Event
- **ID:** `STH_expedition.507`
- **Listed in:** [Events > STH_expedition](https://www.stnewhorizons.org/ai/events/groups/sth-expedition.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_expedition&selectedEvent=STH_expedition.507](https://www.stnewhorizons.org/events.html?namespace=STH_expedition&selectedEvent=STH_expedition.507)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_expedition` (faction: generic, category: misc, 31 events)
- **Title:** An alien ship is closing fast (text key `STH_expedition.507.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_f_alien_ship2` ([image](https://www.stnewhorizons.org/pictures/f_alien_ship2.webp))
- **Source file:** `STH_expedition_events.txt`

## Description

We have detected a ship dropping out of warp very close to our current position. The ship appears to be equipped with similar weapon systems that were used against the derelict vessel.

However before we have time to react the ship opens fire and lands a couple of direct hits on our engines disabling our warp drive. At the same time a scanning beam coming from the alien vessel is detected on board the ship possibly trying to find out if our crew would also be suitable for the collecting operation.

With our weapons now online we manage to land a few hits on the alien ship, but the damage seems to be minimal. This will clearly be a very tough fight.

During the first exchange of fire between the ships a third ship appears at the scene. This new ship appears to be similar to the original derelict alien ship. Perhaps we could show them that we send the distress call and convince them to help us in the fight?

## Trigger Conditions

The event can only fire if:

- **Not:** Country flag *"sth_expedition_recalled"* is set

## Options (2)

1. Try to convince the new ship.
2. Ignore the ship. Focus on the battle.

## Option 1 of 2: Try to convince the new ship.

Button text key: `STH_expedition.507.a`

### Effects

- **Randomly choose one of:**
  - **75:**
    - Trigger event [STH_expedition.508](https://www.stnewhorizons.org/ai/events/STH_expedition.508.md) after 5 days
  - **25:**
    - Trigger event [STH_expedition.509](https://www.stnewhorizons.org/ai/events/STH_expedition.509.md) after 5 days

### Triggers events

- [The new ship opens fire on our attackers](https://www.stnewhorizons.org/ai/events/STH_expedition.508.md) (`STH_expedition.508`)
- [The new ship withdraws from battle](https://www.stnewhorizons.org/ai/events/STH_expedition.509.md) (`STH_expedition.509`)

## Option 2 of 2: Ignore the ship. Focus on the battle.

Button text key: `STH_expedition.507.b`

### Effects

- **If the following is true:**
  - **The owner:**
    - Has **Militarist** ethic OR Has **Fanatic Militarist** ethic
- **Then do:**
  - **The owner:**
    - Small Scaling Unity Reward: **yes**
- **Randomly choose one of:**
  - **75:**
    - Trigger event [STH_expedition.511](https://www.stnewhorizons.org/ai/events/STH_expedition.511.md) after 5 days
  - **25:**
    - Trigger event [STH_expedition.512](https://www.stnewhorizons.org/ai/events/STH_expedition.512.md) after 5 days

### Triggers events

- [Our ship is taking heavy damage](https://www.stnewhorizons.org/ai/events/STH_expedition.511.md) (`STH_expedition.511`)
- [Minimal damage done to the alien ship](https://www.stnewhorizons.org/ai/events/STH_expedition.512.md) (`STH_expedition.512`)

## Triggered By (1)

Events that fire this event:

- [`STH_expedition.504`](https://www.stnewhorizons.org/ai/events/STH_expedition.504.md) - via its own effects (not a specific option)

## Triggers (4)

Events this event fires:

- [The new ship opens fire on our attackers](https://www.stnewhorizons.org/ai/events/STH_expedition.508.md) (`STH_expedition.508`) - from option 1
- [The new ship withdraws from battle](https://www.stnewhorizons.org/ai/events/STH_expedition.509.md) (`STH_expedition.509`) - from option 1
- [Our ship is taking heavy damage](https://www.stnewhorizons.org/ai/events/STH_expedition.511.md) (`STH_expedition.511`) - from option 2
- [Minimal damage done to the alien ship](https://www.stnewhorizons.org/ai/events/STH_expedition.512.md) (`STH_expedition.512`) - from option 2

## Event Chain

Part of a chain of 87 events linked by triggering. Chain start: [`STH_expedition_1.1`](https://www.stnewhorizons.org/ai/events/STH_expedition_1.1.md); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_expedition_1.1`](https://www.stnewhorizons.org/ai/events/STH_expedition_1.1.md)
- depth 1: [Three Year Mission 1: A derelict ship discovered](https://www.stnewhorizons.org/ai/events/STH_expedition.500.md) (`STH_expedition.500`)
- depth 2: [The faith of the crew](https://www.stnewhorizons.org/ai/events/STH_expedition.503.md) (`STH_expedition.503`)
- depth 3: [`STH_expedition.504`](https://www.stnewhorizons.org/ai/events/STH_expedition.504.md)
- depth 4: [An alien ship is closing fast](https://www.stnewhorizons.org/ai/events/STH_expedition.507.md) (`STH_expedition.507`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
