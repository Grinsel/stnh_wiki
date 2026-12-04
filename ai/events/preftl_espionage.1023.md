# \[rogue_agent_planet.GetName\]: Rogue Agent Eliminated

- **Type:** Event
- **ID:** `preftl_espionage.1023`
- **Listed in:** [Events > preftl_espionage](https://www.stnewhorizons.org/ai/events/groups/preftl-espionage.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=preftl_espionage&selectedEvent=preftl_espionage.1023](https://www.stnewhorizons.org/events.html?namespace=preftl_espionage&selectedEvent=preftl_espionage.1023)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `preftl_espionage` (faction: generic, category: misc, 21 events)
- **Title:** \[rogue_agent_planet.GetName\]: Rogue Agent Eliminated (text key `observation.3114.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:rogue_agent_planet`
- **Picture:** `GFX_evt_emergency_workers` ([image](https://www.stnewhorizons.org/pictures/emergency_workers.webp))
- **Source file:** `first_contact_dlc_espionage_events.txt`

## Description

Our agents on \[rogue_agent_planet.GetName\] report the matter of our rogue Spymaster has been dealt with - discretely. \[rogue_agent_spymaster.GetHisHerCap\] death has been blamed on natural causes, and planted information led \[rogue_agent_spymaster.GetHerHim\] lover to believe the agent's body was ultimately incompatible with \[rogue_agent_planet.GetName\]'s atmosphere.

## Trigger Conditions

The event can only fire if:

- Target "rogue agent country" exists
- **Target "rogue agent planet":**
  - Has Observation Outpost: **yes**

## Options (1)

1. This will set an example: never betray us.

## Option 1 of 1: This will set an example: never betray us.

Button text key: `observation.3115.a`

### Effects

- Large Fixed Unity Reward: **yes**
- **Target "rogue agent country":**
  - Remove country flag *"ongoing_preftl_espionage_chain"*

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
- depth 6: [\[rogue_agent_planet.GetName\]: Rogue Agent Eliminated](https://www.stnewhorizons.org/ai/events/preftl_espionage.1023.md) (`preftl_espionage.1023`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
