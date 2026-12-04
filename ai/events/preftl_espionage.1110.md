# \[prelude_to_war_planet.GetName\]: Growing Tensions

- **Type:** Event
- **ID:** `preftl_espionage.1110`
- **Listed in:** [Events > preftl_espionage](https://www.stnewhorizons.org/ai/events/groups/preftl-espionage.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=preftl_espionage&selectedEvent=preftl_espionage.1110](https://www.stnewhorizons.org/events.html?namespace=preftl_espionage&selectedEvent=preftl_espionage.1110)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `preftl_espionage` (faction: generic, category: misc, 21 events)
- **Title:** \[prelude_to_war_planet.GetName\]: Growing Tensions (text key `observation.3131.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:prelude_to_war_planet`
- **Picture:** `GFX_evt_burning_settlement` ([image](https://www.stnewhorizons.org/pictures/burning_settlement.webp))
- **Source file:** `first_contact_dlc_espionage_events.txt`

## Description

Our attempts to replace a key figure on \[From.GetName\] with a body double from our own ranks has gone terribly wrong. Our agents were discovered, and those who weren't killed in the ensuing firefight committed suicide to avoid capture, as per instructions.

The leader they were sent to replace has blamed this incident on a rivaling nation. International tensions on the \[prelude_to_war_planet.GetPlanetMoon\] are growing and several nations have raised their military readiness levels. Our infiltration cells have prepared a global propaganda campaign to defuse the situation, but they will require a Science Ship in orbit to coordinate their efforts.

## Options (1)

1. This will set us back.

## Option 1 of 1: This will set us back.

Button text key: `observation.3101.a`

### Effects

- **Target "prelude to war planet":**
  - **Enable special project:**
    - Name: Avert War on \[prelude_to_war_planet.GetName\]
    - Location: This
    - Owner: Root

## Triggered By (1)

Events that fire this event:

- [`preftl_espionage.1100`](https://www.stnewhorizons.org/ai/events/preftl_espionage.1100.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 13 events linked by triggering. Chain start: [`preftl_espionage.2`](https://www.stnewhorizons.org/ai/events/preftl_espionage.2.md); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`preftl_espionage.2`](https://www.stnewhorizons.org/ai/events/preftl_espionage.2.md)
- depth 1: [`preftl_espionage.1100`](https://www.stnewhorizons.org/ai/events/preftl_espionage.1100.md)
- depth 2: [\[prelude_to_war_planet.GetName\]: Growing Tensions](https://www.stnewhorizons.org/ai/events/preftl_espionage.1110.md) (`preftl_espionage.1110`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
