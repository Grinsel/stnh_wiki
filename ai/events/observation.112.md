# Missile Strikes Observation Post!

- **Type:** Event
- **ID:** `observation.112`
- **Listed in:** [Events > observation](https://www.stnewhorizons.org/ai/events/groups/observation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=observation&selectedEvent=observation.112](https://www.stnewhorizons.org/events.html?namespace=observation&selectedEvent=observation.112)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `observation` (faction: generic, category: misc, 105 events)
- **Title:** Missile Strikes Observation Post! (text key `observation.109.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:pre_ftl_planet`
- **Picture:** `GFX_evt_exploding_ship` ([image](https://www.stnewhorizons.org/pictures/exploding_ship.webp))
- **Source file:** `observation_events.txt`

## Description

Earlier today, a barrage of surface-to-space missiles was launched from the surface of \[pre_ftl_planet.GetName\] at our observation post in high orbit! The station was destroyed with no survivors.

The civilization on the \[pre_ftl_planet.GetPlanetHabitat\]'s surface has advanced at an incredible rate - no doubt thanks to the efforts of our rogue scientist. We must now look upon them as a potential threat, and the window of opportunity to remove the scientist from power has been closed.

## Options (1)

1. Disconcerting.

## Option 1 of 1: Disconcerting.

Button text key: `DISCONCERTING`

### Effects

- **Target "pre ftl planet.observation outpost":**
  - Dismantle: **yes**

## After Effects

Executed after the player has picked an option (whichever it is):

- **Target "pre ftl planet":**
  - **The owner:**
    - Set country flag *"ignore_space_age_requirement"*
    - Trigger event [preftl.1099](https://www.stnewhorizons.org/ai/events/preftl.1099.md)

## Triggers (1)

Events this event fires:

- [`preftl.1099`](https://www.stnewhorizons.org/ai/events/preftl.1099.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 30 events linked by triggering. Chain start: [`preftl.0`](https://www.stnewhorizons.org/ai/events/preftl.0.md); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`preftl.0`](https://www.stnewhorizons.org/ai/events/preftl.0.md)
- depth 1: [`preftl.1099`](https://www.stnewhorizons.org/ai/events/preftl.1099.md)
- depth 2: [Missile Strikes Observation Post!](https://www.stnewhorizons.org/ai/events/observation.112.md) (`observation.112`) <- **this event**

## Flags set by this event

`ignore_space_age_requirement`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
