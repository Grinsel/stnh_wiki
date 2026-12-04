# Communications Established

- **Type:** Event
- **ID:** `preftl.1111`
- **Listed in:** [Events > preftl](https://www.stnewhorizons.org/ai/events/groups/preftl.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.1111](https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.1111)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `preftl` (faction: generic, category: misc, 111 events)
- **Title:** Communications Established (text key `action.13.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM.capital_scope.solar_system`
- **Picture:** `GFX_evt_space_station` ([image](https://www.stnewhorizons.org/pictures/space_station.webp))
- **Source file:** `first_contact_dlc_situation_events.txt`

## Description

The alien civilization on \[From.Capital.GetName\] has finished construction of its first interplanetary vessel in orbit of their homeworld. For better or worse, these aliens are now ready to join the galactic community and must be counted among the galaxy's current spacefaring races.

They appear to have successfully translated our language and have opened diplomatic channels with us.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Remember this as target *"contact_empire"*
- Establish Communications No Message: From
- **Establish Contact:**
  - Who: From
  - Location: FROM.Capital Scope.Solar System

## Options (1)

1. Acknowledged.

## Option 1 of 1: Acknowledged.

Button text key: `ACKNOWLEDGED`

## After Effects

Executed after the player has picked an option (whichever it is):

- ***Behind the scenes:***
  - Trigger event [action.1](https://www.stnewhorizons.org/ai/events/action.1.md)

## Triggers (1)

Events this event fires:

- [First Contact](https://www.stnewhorizons.org/ai/events/action.1.md) (`action.1`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 58 events linked by triggering. Chain start: [Special Project Completed](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.502.md) (`STH_minor_anomaly.502`); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Special Project Completed](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.502.md) (`STH_minor_anomaly.502`)
- depth 1: [First Contact](https://www.stnewhorizons.org/ai/events/action.1.md) (`action.1`)
- depth 2: [Communications Established](https://www.stnewhorizons.org/ai/events/preftl.1111.md) (`preftl.1111`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
