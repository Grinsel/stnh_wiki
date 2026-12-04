# Tactical Command Net Established

- **Type:** Event
- **ID:** `STH_components.5075`
- **Listed in:** [Events > STH_components](https://www.stnewhorizons.org/ai/events/groups/sth-components.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_components&selectedEvent=STH_components.5075](https://www.stnewhorizons.org/events.html?namespace=STH_components&selectedEvent=STH_components.5075)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_components` (faction: generic, category: misc, 49 events)
- **Title:** Tactical Command Net Established (text key `STH_components.5075.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_federation_fleet` ([image](https://www.stnewhorizons.org/pictures/federation_fleet.webp))
- **Source file:** `STH_component_events.txt`

## Description (5 variants)

The event text has 5 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 5

\[event_target:sth_flagship_tactical_command_fleet.GetName\] has established a defensive readiness net with \[event_target:sth_flagship_tactical_command_target.GetName\]. Shield rotation, emergency separation plans, and rescue telemetry have been harmonised to improve fleet survivability.

**Condition** (this text is used if):

- Is Sth Flagship Federation Actor: **yes**

## Description variant 2 of 5

\[event_target:sth_flagship_tactical_command_fleet.GetName\] has opened a Warrior's Command Net with \[event_target:sth_flagship_tactical_command_target.GetName\]. Target locks, attack vectors, and honour-bound kill priorities now thunder across the fleet channel.

**Condition** (this text is used if):

- Is Sth Flagship Klingon Actor: **yes**

## Description variant 3 of 5

\[event_target:sth_flagship_tactical_command_fleet.GetName\] has established an encrypted ambush link with \[event_target:sth_flagship_tactical_command_target.GetName\]. Targeting telemetry is being routed through masked command bursts and false signature overlays.

**Condition** (this text is used if):

- Is Sth Flagship Shadow Actor: **yes**

## Description variant 4 of 5

\[event_target:sth_flagship_tactical_command_fleet.GetName\] has imposed Collective Battle Coordination on \[event_target:sth_flagship_tactical_command_target.GetName\]. Firing solutions and tactical corrections now propagate through the formation with machine precision.

**Condition** (this text is used if):

- Is Sth Flagship Borg Actor: **yes**

## Description variant 5 of 5

\[event_target:sth_flagship_tactical_command_fleet.GetName\] has linked its tactical control systems with \[event_target:sth_flagship_tactical_command_target.GetName\]. Targeting predictions, helm telemetry, and threat-priority data now flow through a unified command net.

**Condition** (this text is used if):

- **None of these:**
  - Is Sth Flagship Federation Actor: **yes**
  - Is Sth Flagship Klingon Actor: **yes**
  - Is Sth Flagship Shadow Actor: **yes**
  - Is Sth Flagship Borg Actor: **yes**

## Options (1)

1. Keep the channel open.

## Option 1 of 1: Keep the channel open.

Button text key: `STH_components.5075.a`

## Triggered By (1)

Events that fire this event:

- [`STH_components.5074`](https://www.stnewhorizons.org/ai/events/STH_components.5074.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`STH_components.5074`](https://www.stnewhorizons.org/ai/events/STH_components.5074.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_components.5074`](https://www.stnewhorizons.org/ai/events/STH_components.5074.md)
- depth 1: [Tactical Command Net Established](https://www.stnewhorizons.org/ai/events/STH_components.5075.md) (`STH_components.5075`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
