# \[rogue_agent_planet.GetName\]: Mass Arrests

- **Type:** Event
- **ID:** `preftl_espionage.1007`
- **Listed in:** [Events > preftl_espionage](https://www.stnewhorizons.org/ai/events/groups/preftl-espionage.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=preftl_espionage&selectedEvent=preftl_espionage.1007](https://www.stnewhorizons.org/events.html?namespace=preftl_espionage&selectedEvent=preftl_espionage.1007)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `preftl_espionage` (faction: generic, category: misc, 21 events)
- **Title:** \[rogue_agent_planet.GetName\]: Mass Arrests (text key `observation.3110.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:rogue_agent_planet`
- **Picture:** `GFX_evt_smugglers_in_bar` ([image](https://www.stnewhorizons.org/pictures/smugglers_in_bar.webp))
- **Source file:** `first_contact_dlc_espionage_events.txt`

## Description

One of our infiltration cells on \[rogue_agent_planet.GetName\] has been all but eliminated in just the last couple of days. The authorities of the nation state in which they were stationed have been hunting them down one by one. Those of our operatives who were in danger of being arrested committed suicide by disintegration as standing protocol dictates. The cell's remaining members are in hiding now, and we are currently working on getting them offworld.

Someone must have tipped the local authorities off and supplied them with a list of all the operatives that were part of this particular cell. Only our rogue agent could have had this information...

## Trigger Conditions

The event can only fire if:

- Target "rogue agent country" exists
- **Target "rogue agent planet":**
  - Has Observation Outpost: **yes**
- **None of the following:**
  - Country flag *"rogue_agent_chain_rogue_active_3"* is set
  - Country flag *"observation_rogue_sighted"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"rogue_agent_chain_rogue_active_3"*

## Options (1)

1. \[rogue_agent_spymaster.GetHeSheCap\] must be stopped.

## Option 1 of 1: \[rogue_agent_spymaster.GetHeSheCap\] must be stopped.

Button text key: `observation.3110.a`

### Effects

- **Pick a random spy network:**
  - **Where:**
    - **The owner:**
      - Is the same as The root scope
    - **Target:**
      - Is the same as Target "rogue agent country"
  - -10 Add Spy Network Level

## Triggered By (1)

Events that fire this event:

- [Incoming Transmission](https://www.stnewhorizons.org/ai/events/preftl_espionage.1003.md) (`preftl_espionage.1003`) - via option 3 "We will hunt you down."

## Event Chain

Part of a chain of 13 events linked by triggering. Chain start: [`preftl_espionage.2`](https://www.stnewhorizons.org/ai/events/preftl_espionage.2.md); this event is at depth 5.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`preftl_espionage.2`](https://www.stnewhorizons.org/ai/events/preftl_espionage.2.md)
- depth 1: [`preftl_espionage.1000`](https://www.stnewhorizons.org/ai/events/preftl_espionage.1000.md)
- depth 2: [\[rogue_agent_planet.GetName\]: Rogue Agent](https://www.stnewhorizons.org/ai/events/preftl_espionage.1001.md) (`preftl_espionage.1001`)
- depth 3: [\[rogue_agent_planet.GetName\]: Incoming Transmission](https://www.stnewhorizons.org/ai/events/preftl_espionage.1002.md) (`preftl_espionage.1002`)
- depth 4: [Incoming Transmission](https://www.stnewhorizons.org/ai/events/preftl_espionage.1003.md) (`preftl_espionage.1003`)
- depth 5: [\[rogue_agent_planet.GetName\]: Mass Arrests](https://www.stnewhorizons.org/ai/events/preftl_espionage.1007.md) (`preftl_espionage.1007`) <- **this event**

## Flags set by this event

`rogue_agent_chain_rogue_active_3`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
