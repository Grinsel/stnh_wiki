# \[rogue_agent_planet.GetName\]: Agent Lost

- **Type:** Event
- **ID:** `preftl_espionage.1021`
- **Listed in:** [Events > preftl_espionage](https://www.stnewhorizons.org/ai/events/groups/preftl-espionage.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=preftl_espionage&selectedEvent=preftl_espionage.1021](https://www.stnewhorizons.org/events.html?namespace=preftl_espionage&selectedEvent=preftl_espionage.1021)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `preftl_espionage` (faction: generic, category: misc, 21 events)
- **Title:** \[rogue_agent_planet.GetName\]: Agent Lost (text key `observation.3113.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:rogue_agent_planet`
- **Picture:** `GFX_evt_infiltration_neutral` ([image](https://www.stnewhorizons.org/pictures/infiltration_neutral.webp))
- **Source file:** `first_contact_dlc_espionage_events.txt`

## Description

Our plan to eliminate our rogue agent on \[rogue_agent_planet.GetName\] has failed - our intelligence sources indicate that \[rogue_agent_spymaster.GetSheHe\] has relocated together with \[rogue_agent_spymaster.GetHerHis\] \[rogue_agent_country.GetSpeciesName\] sweetheart to another safe house at an unknown location.

## Trigger Conditions

The event can only fire if:

- Target "rogue agent country" exists
- **Target "rogue agent planet":**
  - Has Observation Outpost: **yes**

## Options (1)

1. We trained \[rogue_agent_spymaster.GetHimHer\] too well...

## Option 1 of 1: We trained \[rogue_agent_spymaster.GetHimHer\] too well...

Button text key: `observation.3113.a`

**Tooltip:** *Our Spy Network will be dismantled.* (key `observation.3112.c.tooltip`)

### Effects

- **Target "rogue agent country":**
  - Remove country flag *"ongoing_preftl_espionage_chain"*
- **Pick a random spy network:**
  - **Where:**
    - **The owner:**
      - Is the same as The root scope
    - **Target:**
      - Is the same as Target "rogue agent country"
  - -10000 Add Spy Network Level

## Triggered By (1)

Events that fire this event:

- [\[rogue_agent_planet.GetName\]: Rogue Agent Sighted](https://www.stnewhorizons.org/ai/events/preftl_espionage.1010.md) (`preftl_espionage.1010`) - via option 1 "Remove \[rogue_agent_spymaster.GetHerHim\] discretely."

## Event Chain

Part of a chain of 13 events linked by triggering. Chain start: [`preftl_espionage.2`](https://www.stnewhorizons.org/ai/events/preftl_espionage.2.md); this event is at depth 6.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`preftl_espionage.2`](https://www.stnewhorizons.org/ai/events/preftl_espionage.2.md)
- depth 1: [`preftl_espionage.1000`](https://www.stnewhorizons.org/ai/events/preftl_espionage.1000.md)
- depth 2: [\[rogue_agent_planet.GetName\]: Rogue Agent](https://www.stnewhorizons.org/ai/events/preftl_espionage.1001.md) (`preftl_espionage.1001`)
- depth 3: [\[rogue_agent_planet.GetName\]: Incoming Transmission](https://www.stnewhorizons.org/ai/events/preftl_espionage.1002.md) (`preftl_espionage.1002`)
- depth 4: [Incoming Transmission](https://www.stnewhorizons.org/ai/events/preftl_espionage.1003.md) (`preftl_espionage.1003`)
- depth 5: [\[rogue_agent_planet.GetName\]: Rogue Agent Sighted](https://www.stnewhorizons.org/ai/events/preftl_espionage.1010.md) (`preftl_espionage.1010`)
- depth 6: [\[rogue_agent_planet.GetName\]: Agent Lost](https://www.stnewhorizons.org/ai/events/preftl_espionage.1021.md) (`preftl_espionage.1021`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
