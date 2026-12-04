# Planet Invasion Successful

- **Type:** Event
- **ID:** `STH_war.2`
- **Listed in:** [Events > STH_war](https://www.stnewhorizons.org/ai/events/groups/sth-war.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_war&selectedEvent=STH_war.2](https://www.stnewhorizons.org/events.html?namespace=STH_war&selectedEvent=STH_war.2)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_war` (faction: generic, category: war, 79 events)
- **Title:** Planet Invasion Successful (text key `STH_war.2.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_groundBattle1` ([image](https://www.stnewhorizons.org/pictures/groundBattle1.webp))
- **Source file:** `STH_war_events.txt`

## Description

\[root.owner.GetName\] our forces have secured the target on the planet, we are obtaining the tactical information now.

## Trigger Conditions

The event can only fire if:

- Years passed: more than 10
- **THIS:**
  - Is at war
- **FROM:**
  - Country flag *"war_target"* is set
- **FROMFROM:**
  - Has Carrier Flag: War Target Planet
- **The owner:**
  - **Not:** Country flag *"sth_war_planet_occupied"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - Set country flag *"sth_war_planet_occupied"*

## Options (1)

1. OK.

## Option 1 of 1: OK.

Button text key: `STH_war.2.a`

### Effects

- Remove Point Of Interest: Sth War Planetary Invasion Target 1
- Remove global flag *"is_running_a_war_event"*
- Clear Global Event Target: War Target Planet Saved
- Trigger event [STH_war.3](https://www.stnewhorizons.org/ai/events/STH_war.3.md) after 2 days
- Set country flag *"sth_war_planet_occupied"*

### Triggers events

- [Strategic Target Identified](https://www.stnewhorizons.org/ai/events/STH_war.3.md) (`STH_war.3`)

### Flags set

`sth_war_planet_occupied`

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_colony_attackers_win`

## Triggers (1)

Events this event fires:

- [Strategic Target Identified](https://www.stnewhorizons.org/ai/events/STH_war.3.md) (`STH_war.3`) - from option 1

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [Planet Invasion Successful](https://www.stnewhorizons.org/ai/events/STH_war.2.md) (`STH_war.2`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Planet Invasion Successful](https://www.stnewhorizons.org/ai/events/STH_war.2.md) (`STH_war.2`) <- **this event**
- depth 1: [Strategic Target Identified](https://www.stnewhorizons.org/ai/events/STH_war.3.md) (`STH_war.3`)
- depth 2: [Enemy Codes Changed](https://www.stnewhorizons.org/ai/events/STH_war.4.md) (`STH_war.4`)

## Flags set by this event

`sth_war_planet_occupied`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
