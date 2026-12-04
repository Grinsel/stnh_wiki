# The Borg Adapt

- **Type:** Event
- **ID:** `STH_borg.6160`
- **Listed in:** [Events > STH_borg](https://www.stnewhorizons.org/ai/events/groups/sth-borg.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg&selectedEvent=STH_borg.6160](https://www.stnewhorizons.org/events.html?namespace=STH_borg&selectedEvent=STH_borg.6160)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_borg` (faction: borg, category: misc, 98 events)
- **Title:** The Borg Adapt (text key `STH_borg.6160.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_borgShields` ([image](https://www.stnewhorizons.org/pictures/borgShields.webp))
- **Source file:** `STH_borg_mechanics_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

We have begun our first engagement against hostile alien vessels. The Collective will use its knowledge and experience to analyse data from the battle, so we can produce useful adaptations against their weapons. Objective: Total nullification of enemy combat potential.

Borg fleets will automatically research adaptations to enemy weapons and defenses during battle. Progress can be seen in the Situation Log. Enemy damage output is reduced by the indicated amount. (Updates periodically in combat).

**Condition** (this text is used if):

- Is Borg Empire: **yes**

## Description variant 2 of 2

We have engaged the Borg. While initial reports were positive, subsequent descriptions of combat operations paint a disturbing picture: The Borg are rapidly creating countermeasures against our weapons in real time. Top military analysts on \[Root.capital_scope.GetName\] suggest that the Borg will learn to circumvent all of our weapons technologies in a frighteningly short time. We must be careful.

Borg fleets will eventually become nearly impossible to defeat if engaged for too long. The effectiveness of Borg adaptation is reduced with each new technology you research.

**Condition** (this text is used if):

- Is Borg Empire: **no**

## Options (2)

1. Resistance is futile.
2. Begin researching solutions at once.

## Option 1 of 2: Resistance is futile.

Button text key: `STH_borg.6160.a`

### Shows if

The option is only shown if:

- Is Borg Empire: **yes**

## Option 2 of 2: Begin researching solutions at once.

Button text key: `STH_borg.6160.b`

### Shows if

The option is only shown if:

- Is Borg Empire: **no**

## Triggered By (1)

Events that fire this event:

- [`STH_borg.6150`](https://www.stnewhorizons.org/ai/events/STH_borg.6150.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`STH_borg.6150`](https://www.stnewhorizons.org/ai/events/STH_borg.6150.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_borg.6150`](https://www.stnewhorizons.org/ai/events/STH_borg.6150.md)
- depth 1: [The Borg Adapt](https://www.stnewhorizons.org/ai/events/STH_borg.6160.md) (`STH_borg.6160`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
