# STH_galactic_war.132

- **Type:** Event
- **ID:** `STH_galactic_war.132`
- **Listed in:** [Events > STH_galactic_war](https://www.stnewhorizons.org/ai/events/groups/sth-galactic-war.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_galactic_war&selectedEvent=STH_galactic_war.132](https://www.stnewhorizons.org/events.html?namespace=STH_galactic_war&selectedEvent=STH_galactic_war.132)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_galactic_war` (faction: generic, category: war, 103 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_galactic_war_events.txt`

## Trigger Conditions

The event can only fire if:

- Global flag *"galactic_war_YES"* is set
- Global flag *"battle_of_the_binary"* is set
- **FROM:**
  - Leader flag *"kolLeader"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"klingon_empire"* is set
  - Set country flag *"ufp_leader_killed"*
  - Trigger event [STH_galactic_war.134](https://www.stnewhorizons.org/ai/events/STH_galactic_war.134.md) after 4 days
- **Pick a random country:**
  - **Where:**
    - Country flag *"united_federation_of_planets"* is set
  - Set country flag *"ufp_leader_killed"*
  - Trigger event [STH_galactic_war.133](https://www.stnewhorizons.org/ai/events/STH_galactic_war.133.md) after 1 days

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_leader_death`

## Triggers (2)

Events this event fires:

- [Klingon War Leader Killed](https://www.stnewhorizons.org/ai/events/STH_galactic_war.133.md) (`STH_galactic_war.133`) - from the event's own effects (not a specific option)
- [Kol Killed in combat](https://www.stnewhorizons.org/ai/events/STH_galactic_war.134.md) (`STH_galactic_war.134`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [`STH_galactic_war.132`](https://www.stnewhorizons.org/ai/events/STH_galactic_war.132.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_galactic_war.132`](https://www.stnewhorizons.org/ai/events/STH_galactic_war.132.md) <- **this event**
- depth 1: [Klingon War Leader Killed](https://www.stnewhorizons.org/ai/events/STH_galactic_war.133.md) (`STH_galactic_war.133`)
- depth 1: [Kol Killed in combat](https://www.stnewhorizons.org/ai/events/STH_galactic_war.134.md) (`STH_galactic_war.134`)

## Flags set by this event

`ufp_leader_killed`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
