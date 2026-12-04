# \[From.GetName\] Expansionism

- **Type:** Event
- **ID:** `sth_pulse.106`
- **Listed in:** [Events > sth_pulse](https://www.stnewhorizons.org/ai/events/groups/sth-pulse.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_pulse&selectedEvent=sth_pulse.106](https://www.stnewhorizons.org/events.html?namespace=sth_pulse&selectedEvent=sth_pulse.106)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `sth_pulse` (faction: generic, category: misc, 37 events)
- **Title:** \[From.GetName\] Expansionism (text key `sth_pulse.106.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_starMap` ([image](https://www.stnewhorizons.org/pictures/starMap.webp))
- **Source file:** `STH_pulse_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

The \[From.GetName\] have looked with envy on their galactic neighbours' growth in territory and prestige. Many factions on \[From.Capital.GetName\] have pushed the government to commit to exploration and expansion into the galaxy and reject the isolationism of the past.

**Condition** (this text is used if):

- Is not an Assimilator

## Description variant 2 of 2

The \[From.owner_species.GetBorgSpeciesNumber\] empire known as the \[From.GetName\] has commenced exploration and expansion ending an extended period of dormancy.

**Condition** (this text is used if):

- Is an Assimilator empire

## Options (2)

1. Understood.
2. Irrelevant.

## Option 1 of 2: Understood.

Button text key: `sth_pulse.106.a`

## Option 2 of 2: Irrelevant.

Button text key: `sth_pulse.106.borg`

### Effects

- **Exclusive Trigger:**
  - Is an Assimilator empire

## Triggered By (1)

Events that fire this event:

- [`sth_pulse.105`](https://www.stnewhorizons.org/ai/events/sth_pulse.105.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`sth_pulse.105`](https://www.stnewhorizons.org/ai/events/sth_pulse.105.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`sth_pulse.105`](https://www.stnewhorizons.org/ai/events/sth_pulse.105.md)
- depth 1: [\[From.GetName\] Expansionism](https://www.stnewhorizons.org/ai/events/sth_pulse.106.md) (`sth_pulse.106`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
