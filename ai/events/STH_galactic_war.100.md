# STH_galactic_war.100

- **Type:** Event
- **ID:** `STH_galactic_war.100`
- **Listed in:** [Events > STH_galactic_war](https://www.stnewhorizons.org/ai/events/groups/sth-galactic-war.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_galactic_war&selectedEvent=STH_galactic_war.100](https://www.stnewhorizons.org/events.html?namespace=STH_galactic_war&selectedEvent=STH_galactic_war.100)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_galactic_war` (faction: generic, category: war, 103 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** Yes
- **Location scope:** `ROOT`
- **Source file:** `STH_galactic_war_events.txt`

## Trigger Conditions

The event can only fire if:

- Is Tng Era: **no**
- Years passed: more than 95
- Are Crisis Allowed: **yes**
- Are Story Events Allowed: **yes**
- Target "united federation of planets" exists
- Country flag *"klingon_empire"* is set
- **Opinion Level:**
  - Who: Event Target:United Federation Of Planets
  - Level: fewer than good
- Is at peace OR Global flag *"STH_canon_mode_on"* is set
- **Not:** Is at war with Target "united federation of planets"
- Has Established Contact: Event Target:United Federation Of Planets
- **Not:** Country flag *"battle_of_the_binary_started"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Trigger event [STH_galactic_war.101](https://www.stnewhorizons.org/ai/events/STH_galactic_war.101.md) after 35 days (random delay up to 10 days)
- Set country flag *"battle_of_the_binary_started"*

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_yearly_pulse_country`

## Triggers (1)

Events this event fires:

- [An audiance with the House of T'Kuvma](https://www.stnewhorizons.org/ai/events/STH_galactic_war.101.md) (`STH_galactic_war.101`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 31 events linked by triggering. Chain start: [`STH_fix.133`](https://www.stnewhorizons.org/ai/events/STH_fix.133.md); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_fix.133`](https://www.stnewhorizons.org/ai/events/STH_fix.133.md)
- depth 1: [Ship of the Dead recovered](https://www.stnewhorizons.org/ai/events/STH_galactic_war.131.md) (`STH_galactic_war.131`)
- depth 2: [An audiance with the House of T'Kuvma](https://www.stnewhorizons.org/ai/events/STH_galactic_war.101.md) (`STH_galactic_war.101`)
- depth 3: [`STH_galactic_war.100`](https://www.stnewhorizons.org/ai/events/STH_galactic_war.100.md) <- **this event**

## Flags set by this event

`battle_of_the_binary_started`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
