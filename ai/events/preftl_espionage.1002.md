# \[rogue_agent_planet.GetName\]: Incoming Transmission

- **Type:** Event
- **ID:** `preftl_espionage.1002`
- **Listed in:** [Events > preftl_espionage](https://www.stnewhorizons.org/ai/events/groups/preftl-espionage.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=preftl_espionage&selectedEvent=preftl_espionage.1002](https://www.stnewhorizons.org/events.html?namespace=preftl_espionage&selectedEvent=preftl_espionage.1002)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `preftl_espionage` (faction: generic, category: misc, 21 events)
- **Title:** \[rogue_agent_planet.GetName\]: Incoming Transmission (text key `observation.3103.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:rogue_agent_planet`
- **Picture:** `sth_GFX_evt_satellite_in_orbit` ([image](https://www.stnewhorizons.org/pictures/satellite_in_orbit.webp))
- **Source file:** `first_contact_dlc_espionage_events.txt`

## Description

We are picking up a scrambled transmission coming from the surface of \[rogue_agent_planet.GetName\]. It is using a frequency normally reserved for our infiltration cells, but none of them are currently transmitting. Could this be our rogue agent?

## Trigger Conditions

The event can only fire if:

- Target "rogue agent country" exists
- **Target "rogue agent planet":**
  - Has Observation Outpost: **yes**

## Options (1)

1. On screen.

## Option 1 of 1: On screen.

Button text key: `ONSCREEN`

### Effects

- Trigger event [preftl_espionage.1003](https://www.stnewhorizons.org/ai/events/preftl_espionage.1003.md)

### Triggers events

- [Incoming Transmission](https://www.stnewhorizons.org/ai/events/preftl_espionage.1003.md) (`preftl_espionage.1003`)

## Triggered By (1)

Events that fire this event:

- [\[rogue_agent_planet.GetName\]: Rogue Agent](https://www.stnewhorizons.org/ai/events/preftl_espionage.1001.md) (`preftl_espionage.1001`) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [Incoming Transmission](https://www.stnewhorizons.org/ai/events/preftl_espionage.1003.md) (`preftl_espionage.1003`) - from option 1

## Event Chain

Part of a chain of 13 events linked by triggering. Chain start: [`preftl_espionage.2`](https://www.stnewhorizons.org/ai/events/preftl_espionage.2.md); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`preftl_espionage.2`](https://www.stnewhorizons.org/ai/events/preftl_espionage.2.md)
- depth 1: [`preftl_espionage.1000`](https://www.stnewhorizons.org/ai/events/preftl_espionage.1000.md)
- depth 2: [\[rogue_agent_planet.GetName\]: Rogue Agent](https://www.stnewhorizons.org/ai/events/preftl_espionage.1001.md) (`preftl_espionage.1001`)
- depth 3: [\[rogue_agent_planet.GetName\]: Incoming Transmission](https://www.stnewhorizons.org/ai/events/preftl_espionage.1002.md) (`preftl_espionage.1002`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
