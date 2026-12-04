# Victory!

- **Type:** Event
- **ID:** `STH_tribbles.9`
- **Listed in:** [Events > STH_tribbles](https://www.stnewhorizons.org/ai/events/groups/sth-tribbles.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_tribbles&selectedEvent=STH_tribbles.9](https://www.stnewhorizons.org/events.html?namespace=STH_tribbles&selectedEvent=STH_tribbles.9)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_tribbles` (faction: generic, category: anomaly, 17 events)
- **Title:** Victory! (text key `STH_tribbles.9.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `sth_GFX_evt_exploding_ship` ([image](https://www.stnewhorizons.org/pictures/exploding_ship.webp))
- **Source file:** `STH_anomaly_TroubleWithTribbles.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

The barrage of exploding Tribbles managed to hit a crucial system on the lead mercenary ship causing massive power failures throughout their primary systems. Shocked and embarrassed they hastily call off their attack and retreat.

Leaving the crew time to deal with their unwanted guests.

**Condition** (this text is used if):

- Ship flag *"tribble_missles_fired"* is set

## Description variant 2 of 2

A well aimed and lucky burst of fire from \[tribble_ship.GetName\] was able to hit a crucial system on one of the inbound attackers. Convinced that their target was not as easy as hoped they beat a quick retreat. Leaving the crew time to deal with their unwanted guests.

**Condition** (this text is used if):

- **Not:** Ship flag *"tribble_missles_fired"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remember this as target *"tribble_ship"*
- **If the following is true:**
  - The leader exists
- **Then do:**
  - **The leader:**
    - +100 Add Experience

## Options (1)

1. Get those Tribbles off the ship!

## Option 1 of 1: Get those Tribbles off the ship!

Button text key: `STH_tribbles.9.a`

### Effects

- Remove modifier **"Tribbles on the ship"**

## Triggered By (1)

Events that fire this event:

- [Vessel under attack!](https://www.stnewhorizons.org/ai/events/STH_tribbles.8.md) (`STH_tribbles.8`) - via option 2 "Battle Stations."

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [`STH_tribbles.30`](https://www.stnewhorizons.org/ai/events/STH_tribbles.30.md); this event is at depth 3.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_tribbles.30`](https://www.stnewhorizons.org/ai/events/STH_tribbles.30.md)
- depth 1: [Tribbles on the loose!](https://www.stnewhorizons.org/ai/events/STH_tribbles.7.md) (`STH_tribbles.7`)
- depth 2: [Ship destroyed!](https://www.stnewhorizons.org/ai/events/STH_tribbles.10.md) (`STH_tribbles.10`)
- depth 2: [Ship damaged](https://www.stnewhorizons.org/ai/events/STH_tribbles.11.md) (`STH_tribbles.11`)
- depth 2: [A Tribble free zone](https://www.stnewhorizons.org/ai/events/STH_tribbles.12.md) (`STH_tribbles.12`)
- depth 2: [Vessel under attack!](https://www.stnewhorizons.org/ai/events/STH_tribbles.8.md) (`STH_tribbles.8`)
- depth 3: [Victory!](https://www.stnewhorizons.org/ai/events/STH_tribbles.9.md) (`STH_tribbles.9`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
