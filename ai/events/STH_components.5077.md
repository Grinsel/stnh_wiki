# Diplomatic Mission Complete

- **Type:** Event
- **ID:** `STH_components.5077`
- **Listed in:** [Events > STH_components](https://www.stnewhorizons.org/ai/events/groups/sth-components.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_components&selectedEvent=STH_components.5077](https://www.stnewhorizons.org/events.html?namespace=STH_components&selectedEvent=STH_components.5077)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_components` (faction: generic, category: misc, 49 events)
- **Title:** Diplomatic Mission Complete (text key `STH_components.5077.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_second_contact` ([image](https://www.stnewhorizons.org/pictures/second_contact.webp))
- **Source file:** `STH_component_events.txt`

## Description (4 variants)

The event text has 4 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 4

\[event_target:sth_flagship_diplomatic_mission_fleet.GetName\] has completed a Federation diplomatic mission to \[event_target:sth_flagship_diplomatic_mission_planet.GetName\]. Scientific exchange, cultural briefings, and open diplomatic channels have left a strong impression on the \[event_target:sth_flagship_diplomatic_mission_target.GetName\].

**Condition** (this text is used if):

- Is Sth Flagship Federation Actor: **yes**

## Description variant 2 of 4

\[event_target:sth_flagship_diplomatic_mission_fleet.GetName\] has concluded an honour visit to \[event_target:sth_flagship_diplomatic_mission_planet.GetName\]. The exchange was direct, martial, and memorable; the \[event_target:sth_flagship_diplomatic_mission_target.GetName\] now better understand the strength behind our words.

**Condition** (this text is used if):

- Is Sth Flagship Klingon Actor: **yes**

## Description variant 3 of 4

\[event_target:sth_flagship_diplomatic_mission_fleet.GetName\] has completed a discreet diplomatic mission to \[event_target:sth_flagship_diplomatic_mission_planet.GetName\]. Formal courtesies were exchanged, but the more valuable results are already being routed to our intelligence analysts.

**Condition** (this text is used if):

- Is Sth Flagship Shadow Actor: **yes**

## Description variant 4 of 4

\[event_target:sth_flagship_diplomatic_mission_fleet.GetName\] has completed a formal diplomatic visit to \[event_target:sth_flagship_diplomatic_mission_planet.GetName\]. The mission has strengthened official channels with the \[event_target:sth_flagship_diplomatic_mission_target.GetName\].

**Condition** (this text is used if):

- **None of these:**
  - Is Sth Flagship Federation Actor: **yes**
  - Is Sth Flagship Klingon Actor: **yes**
  - Is Sth Flagship Shadow Actor: **yes**

## Options (1)

1. A useful exchange.

## Option 1 of 1: A useful exchange.

Button text key: `STH_components.5077.a`

## Triggered By (1)

Events that fire this event:

- [`STH_components.5076`](https://www.stnewhorizons.org/ai/events/STH_components.5076.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [`STH_components.5076`](https://www.stnewhorizons.org/ai/events/STH_components.5076.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_components.5076`](https://www.stnewhorizons.org/ai/events/STH_components.5076.md)
- depth 1: [Diplomatic Mission Complete](https://www.stnewhorizons.org/ai/events/STH_components.5077.md) (`STH_components.5077`) <- **this event**
- depth 1: [Flagship Diplomatic Visit](https://www.stnewhorizons.org/ai/events/STH_components.5078.md) (`STH_components.5078`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
