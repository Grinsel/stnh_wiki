# Kol Killed in combat

- **Type:** Event
- **ID:** `STH_galactic_war.134`
- **Listed in:** [Events > STH_galactic_war](https://www.stnewhorizons.org/ai/events/groups/sth-galactic-war.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_galactic_war&selectedEvent=STH_galactic_war.134](https://www.stnewhorizons.org/events.html?namespace=STH_galactic_war&selectedEvent=STH_galactic_war.134)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_galactic_war` (faction: generic, category: war, 103 events)
- **Title:** Kol Killed in combat (text key `STH_galactic_war.134.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_battle_binary_2` ([image](https://www.stnewhorizons.org/pictures/battle_of_the_binary_2.webp))
- **Source file:** `STH_galactic_war_events.txt`

## Description

\[Root.GetRulerTitle\] our war leader Kol has been slain in battle and with it ends the Beacon of Kahless, our warriors now believe the crusade to be over and honour to have been satisfied.

## Options (2)

1. Abandon the war.
2. Fight on.

## Option 1 of 2: Abandon the war.

Button text key: `STH_galactic_war.134.a`

### Effects

- **Every War:**
  - **Where:**
    - **Any War Participant:**
      - Is the same as The root scope
  - End War Effect: **yes**
- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"lrellLeader"* is set
  - Remember this as target *"lrellLeader"*
- Assign leader: Target "lrellLeader"

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 20`

## Option 2 of 2: Fight on.

Button text key: `STH_galactic_war.134.b`

## Triggered By (1)

Events that fire this event:

- [`STH_galactic_war.132`](https://www.stnewhorizons.org/ai/events/STH_galactic_war.132.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [`STH_galactic_war.132`](https://www.stnewhorizons.org/ai/events/STH_galactic_war.132.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_galactic_war.132`](https://www.stnewhorizons.org/ai/events/STH_galactic_war.132.md)
- depth 1: [Klingon War Leader Killed](https://www.stnewhorizons.org/ai/events/STH_galactic_war.133.md) (`STH_galactic_war.133`)
- depth 1: [Kol Killed in combat](https://www.stnewhorizons.org/ai/events/STH_galactic_war.134.md) (`STH_galactic_war.134`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
