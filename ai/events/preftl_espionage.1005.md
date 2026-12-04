# \[rogue_agent_planet.GetName\]: Operatives Hunted

- **Type:** Event
- **ID:** `preftl_espionage.1005`
- **Listed in:** [Events > preftl_espionage](https://www.stnewhorizons.org/ai/events/groups/preftl-espionage.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=preftl_espionage&selectedEvent=preftl_espionage.1005](https://www.stnewhorizons.org/events.html?namespace=preftl_espionage&selectedEvent=preftl_espionage.1005)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `preftl_espionage` (faction: generic, category: misc, 21 events)
- **Title:** \[rogue_agent_planet.GetName\]: Operatives Hunted (text key `observation.3106.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:rogue_agent_planet`
- **Picture:** `GFX_evt_cover_blown` ([image](https://www.stnewhorizons.org/pictures/cover_blown.webp))
- **Source file:** `first_contact_dlc_espionage_events.txt`

## Description

Someone has been picking off our covert operatives on \[rogue_agent_planet.GetName\]. Several agents that were shadowing potential \[rogue_agent_country.GetSpeciesName\] acquisition targets have been found dead. While it's not impossible that the assassin or assassins came from an indigenous special forces outfit, the methods used in these takedowns indicate \[Root.GetSpeciesName\] military training.

There is a high probability that these killings are the work of our rogue operative. \[rogue_agent_spymaster.GetName\] knows how our infiltration cells function, and has the training to kill both efficiently and silently.

## Trigger Conditions

The event can only fire if:

- Target "rogue agent country" exists
- **Target "rogue agent planet":**
  - Has Observation Outpost: **yes**
- **None of these:**
  - Country flag *"rogue_agent_chain_rogue_active_1"* is set
  - Country flag *"observation_rogue_sighted"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"rogue_agent_chain_rogue_active_1"*

## Options (1)

1. This is intolerable.

## Option 1 of 1: This is intolerable.

Button text key: `observation.3106.a`

### Effects

- **Pick a random spy network:**
  - **Where:**
    - **The owner:**
      - Is the same as The root scope
    - **Target:**
      - Is the same as Target "rogue agent country"
  - -5 Add Spy Network Level
  - **If the following is true:**
    - The leader exists
  - **Then do:**
    - **The leader:**
      - **Kill leader:**
        - Show Notification: **no**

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
- depth 5: [\[rogue_agent_planet.GetName\]: Operatives Hunted](https://www.stnewhorizons.org/ai/events/preftl_espionage.1005.md) (`preftl_espionage.1005`) <- **this event**

## Flags set by this event

`rogue_agent_chain_rogue_active_1`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
