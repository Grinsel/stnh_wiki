# The Klingon and the Tribble

- **Type:** Event
- **ID:** `STH_tribbles.27`
- **Listed in:** [Events > STH_tribbles](https://www.stnewhorizons.org/ai/events/groups/sth-tribbles.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_tribbles&selectedEvent=STH_tribbles.27](https://www.stnewhorizons.org/events.html?namespace=STH_tribbles&selectedEvent=STH_tribbles.27)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_tribbles` (faction: generic, category: anomaly, 17 events)
- **Title:** The Klingon and the Tribble (text key `STH_tribbles.27.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `sth_GFX_evt_tribbleExperiment3` ([image](https://www.stnewhorizons.org/pictures/tribbleExperiment3.webp))
- **Source file:** `STH_anomaly_TroubleWithTribbles.txt`

## Description

Despite clearing the Tribbles from \[kdf_klingon_tribble_leader.GetHerHis\] ship, \[kdf_klingon_tribble_leader.GetName\] could still hear the squeak, squeak, squeak of a Tribble, never in sight and always mocking them from some unseen location. As if haunted by the ghost of some evil Tribble.

## Trigger Conditions

The event can only fire if:

- Country flag *"klingon_empire"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"tribble_dishonour"* is set
    - **Not:** Has trait **The Evil Tribble**
  - Remember this as target *"kdf_klingon_tribble_leader"*

## Options (1)

1. The dishonour.

## Option 1 of 1: The dishonour.

Button text key: `STH_tribbles.27.a`

### Effects

- **Target "kdf klingon tribble leader":**
  - Gain trait: **The Evil Tribble**
  - -100 Add Experience
- ***Behind the scenes:***
  - Trigger event [STH_tribbles.28](https://www.stnewhorizons.org/ai/events/STH_tribbles.28.md) after 900 days (random delay up to 50 days)

### Triggers events

- [Death by Tribble](https://www.stnewhorizons.org/ai/events/STH_tribbles.28.md) (`STH_tribbles.28`)

## Triggered By (1)

Events that fire this event:

- [Tribbles loose on \[kdf_tribble_ship.GetName\]](https://www.stnewhorizons.org/ai/events/STH_tribbles.26.md) (`STH_tribbles.26`) - via option 1 "The dishonour."

## Triggers (1)

Events this event fires:

- [Death by Tribble](https://www.stnewhorizons.org/ai/events/STH_tribbles.28.md) (`STH_tribbles.28`) - from option 1

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [Tribbles loose on \[kdf_tribble_ship.GetName\]](https://www.stnewhorizons.org/ai/events/STH_tribbles.26.md) (`STH_tribbles.26`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Tribbles loose on \[kdf_tribble_ship.GetName\]](https://www.stnewhorizons.org/ai/events/STH_tribbles.26.md) (`STH_tribbles.26`)
- depth 1: [The Klingon and the Tribble](https://www.stnewhorizons.org/ai/events/STH_tribbles.27.md) (`STH_tribbles.27`) <- **this event**
- depth 2: [Death by Tribble](https://www.stnewhorizons.org/ai/events/STH_tribbles.28.md) (`STH_tribbles.28`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
