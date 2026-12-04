# Incoming Transmission

- **Type:** Event
- **ID:** `observation.111`
- **Listed in:** [Events > observation](https://www.stnewhorizons.org/ai/events/groups/observation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=observation&selectedEvent=observation.111](https://www.stnewhorizons.org/events.html?namespace=observation&selectedEvent=observation.111)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `observation` (faction: generic, category: misc, 105 events)
- **Title:** Incoming Transmission (text key `TRANSMISSION`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `earth_room` ([image](https://www.stnewhorizons.org/pictures/earth_room.webp))
- **Source file:** `observation_events.txt`

## Description

I suppose I should be thankful that you have returned me to my disciples. Despite the unjust treatment I received, the confinement and ludicrous psychological assessments, I am willing to let bygones be bygones. As long as you leave me and my people alone, we can find a way to coexist. Space is very big after all.

## Options (1)

1. We shall see.

## Option 1 of 1: We shall see.

Button text key: `observation.111.a`

## After Effects

Executed after the player has picked an option (whichever it is):

- ***Behind the scenes:***
  - **Target "pre ftl country":**
    - Set country flag *"ignore_space_age_requirement"*
    - Trigger event [preftl.1099](https://www.stnewhorizons.org/ai/events/preftl.1099.md)

## Triggered By (1)

Events that fire this event:

- [Incoming Transmission](https://www.stnewhorizons.org/ai/events/observation.110.md) (`observation.110`) - via option 4 "Very well. \[missing_scientist.GetHeSheCap\] will be released into your custody."

## Triggers (1)

Events this event fires:

- [`preftl.1099`](https://www.stnewhorizons.org/ai/events/preftl.1099.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 30 events linked by triggering. Chain start: [`preftl.0`](https://www.stnewhorizons.org/ai/events/preftl.0.md); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`preftl.0`](https://www.stnewhorizons.org/ai/events/preftl.0.md)
- depth 1: [`preftl.1099`](https://www.stnewhorizons.org/ai/events/preftl.1099.md)
- depth 2: [Incoming Transmission](https://www.stnewhorizons.org/ai/events/observation.111.md) (`observation.111`) <- **this event**

## Flags set by this event

`ignore_space_age_requirement`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
