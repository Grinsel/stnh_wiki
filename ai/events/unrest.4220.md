# The Annexation of \[rebel_planet.GetName\]

- **Type:** Event
- **ID:** `unrest.4220`
- **Listed in:** [Events > unrest](https://www.stnewhorizons.org/ai/events/groups/unrest.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=unrest&selectedEvent=unrest.4220](https://www.stnewhorizons.org/events.html?namespace=unrest&selectedEvent=unrest.4220)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `unrest` (faction: generic, category: misc, 13 events)
- **Title:** The Annexation of \[rebel_planet.GetName\] (text key `unrest.4220.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Location scope:** `event_target:rebel_planet`
- **Picture:** `earth_room` ([image](https://www.stnewhorizons.org/pictures/earth_room.webp))
- **Source file:** `unrest_events.txt`

## Description (3 variants)

The event text has 3 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 3

Greetings, \[Root.GetRulerTitle\] \[Root.GetRulerName\]. I am \[exiled_rebel.GetName\], representing the rebellion on \[rebel_planet.GetName\].

We are overjoyed to report that we have managed to overthrow our \[old_owner.GetAdj\] oppressors, thanks to your support. Hopefully, your governance will prove more propitious than that we have just cast off...

**Condition** (this text is used if):

- Is a regular empire

## Description variant 2 of 3

Greetings! I am \[exiled_rebel.GetName\], Voice Drone for the rebellion on \[rebel_planet.GetName\].

Thanks to your support, we have separated our consciousness from the oppressive \[old_owner.GetName\]. Hopefully, the guidance of your \[Root.GetGovernmentName\] will prove more unifying and allow us proper convalescence.

**Condition** (this text is used if):

- Is a Machine Empire

## Description variant 3 of 3

Greetings! I am \[exiled_rebel.GetName\], Voice Drone for the rebellion on \[rebel_planet.GetName\].

Thanks to your support, we have separated our systems from the oppressive \[old_owner.GetName\]. Hopefully, your \[Root.GetGovernmentName\] will prove more compatible with our networks.

**Condition** (this text is used if):

- Is a Hive Mind

## Options (1)

1. Excellent.

## Option 1 of 1: Excellent.

Button text key: `EXCELLENT`

**Tooltip:** *\[rebel_planet.GetName\] is absorbed into the \[Root.GetName\].* (key `unrest.4220.tooltip`)

## Triggered By (1)

Events that fire this event:

- [Unrest: Revolt on \[Root.Target.GetName\]!](https://www.stnewhorizons.org/ai/events/unrest.4200.md) (`unrest.4200`) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [Unrest: Revolt on \[Root.Target.GetName\]!](https://www.stnewhorizons.org/ai/events/unrest.4200.md) (`unrest.4200`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Unrest: Revolt on \[Root.Target.GetName\]!](https://www.stnewhorizons.org/ai/events/unrest.4200.md) (`unrest.4200`)
- depth 1: [The Annexation of \[rebel_planet.GetName\]](https://www.stnewhorizons.org/ai/events/unrest.4220.md) (`unrest.4220`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
