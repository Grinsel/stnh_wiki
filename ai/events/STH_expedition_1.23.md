# Three Year Mission 1: Defeat

- **Type:** Event
- **ID:** `STH_expedition_1.23`
- **Listed in:** [Events > STH_expedition_1](https://www.stnewhorizons.org/ai/events/groups/sth-expedition-1.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_expedition_1&selectedEvent=STH_expedition_1.23](https://www.stnewhorizons.org/events.html?namespace=STH_expedition_1&selectedEvent=STH_expedition_1.23)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_expedition_1` (faction: generic, category: misc, 27 events)
- **Title:** Three Year Mission 1: Defeat (text key `STH_expedition.23.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_starshipExplosion` ([image](https://www.stnewhorizons.org/pictures/starshipExplosion.webp))
- **Source file:** `STH_expedition_events_1.txt`

## Description

\[Root.GetRulerTitle\] \[Root.GetRulerName\], I am sorry to report that our expedition has come to an early end. We picked up their distress call earlier today via our long range communications, it appears the expedition attempted to defend themselves against an unknown attacker but were ultimately unsuccessful.

Sadly the ship appears to have been destroyed with all hands.

## Trigger Conditions

The event can only fire if:

- **Not:** Country flag *"sth_expedition_recalled"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"sth_expedition_leader_1"* is set
  - Remember this as target *"sth_expedition_leader_1"*
- **Pick a random owned ship:**
  - **Where:**
    - Ship flag *"sth_expedition_ship_1"* is set
  - Remember this as target *"sth_expedition_ship_1"*
- **Pick a random owned fleet:**
  - **Where:**
    - Fleet flag *"sth_expedition_fleet_1"* is set
  - Remember this as target *"sth_expedition_fleet_1"*

## Options (1)

1. Tragic.

## Option 1 of 1: Tragic.

Button text key: `STH_expedition.23.a`

### Effects

- Massive Fixed Influence Cost: **yes**
- **Pick a random owned ship:**
  - **Where:**
    - Ship flag *"sth_expedition_ship_1"* is set
  - **The fleet:**
    - **The leader:**
      - Lose trait: **On an Expedition**
  - Destroy Ship: THIS
- **Pick a random owned fleet:**
  - **Where:**
    - Fleet flag *"sth_expedition_fleet_1"* is set
  - Set Event Locked: **no**
- **Random Situation:**
  - **Where:**
    - Is Situation Type: Expedition: To Boldly Go
  - Abort Situation: This

## Triggered By (1)

Events that fire this event:

- [Three Year Mission 1: Under Attack](https://www.stnewhorizons.org/ai/events/STH_expedition_1.21.md) (`STH_expedition_1.21`) - via option 1 "Battle Stations."

## Event Chain

Part of a chain of 87 events linked by triggering. Chain start: [`STH_expedition_1.1`](https://www.stnewhorizons.org/ai/events/STH_expedition_1.1.md); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_expedition_1.1`](https://www.stnewhorizons.org/ai/events/STH_expedition_1.1.md)
- depth 1: [Three Year Mission 1: Under Attack](https://www.stnewhorizons.org/ai/events/STH_expedition_1.21.md) (`STH_expedition_1.21`)
- depth 2: [Three Year Mission 1: Defeat](https://www.stnewhorizons.org/ai/events/STH_expedition_1.23.md) (`STH_expedition_1.23`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
