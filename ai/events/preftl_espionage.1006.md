# \[rogue_agent_planet.GetName\]: Media Witch Hunt

- **Type:** Event
- **ID:** `preftl_espionage.1006`
- **Listed in:** [Events > preftl_espionage](https://www.stnewhorizons.org/ai/events/groups/preftl-espionage.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=preftl_espionage&selectedEvent=preftl_espionage.1006](https://www.stnewhorizons.org/events.html?namespace=preftl_espionage&selectedEvent=preftl_espionage.1006)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `preftl_espionage` (faction: generic, category: misc, 21 events)
- **Title:** \[rogue_agent_planet.GetName\]: Media Witch Hunt (text key `observation.3108.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:rogue_agent_planet`
- **Picture:** `GFX_evt_news_room` ([image](https://www.stnewhorizons.org/pictures/news_room.webp))
- **Source file:** `first_contact_dlc_espionage_events.txt`

## Description

Reports are beginning to surface from local media outlets on \[rogue_agent_country.GetName\] that speak of some kind of massive global conspiracy perpetrated by aliens. The respectable \[From.Owner.GetSpeciesName\] media has yet to touch this subject matter and much of what has been reported is pure conjecture, but there are some details that could only be known by someone with intimate knowledge of our covert operations.

We can only assume that our rogue agent has been feeding information about our infiltration program to the media. This will require some damage control.

## Trigger Conditions

The event can only fire if:

- Target "rogue agent country" exists
- **Target "rogue agent planet":**
  - Has Observation Outpost: **yes**
- **None of these:**
  - Country flag *"rogue_agent_chain_rogue_active_2"* is set
  - Country flag *"observation_rogue_sighted"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"rogue_agent_chain_rogue_active_2"*

## Options (1)

1. We need a firmer grip on their media.

## Option 1 of 1: We need a firmer grip on their media.

Button text key: `observation.3108.a`

### Effects

- **Target "rogue agent country":**
  - +10 Add Awareness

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
- depth 5: [\[rogue_agent_planet.GetName\]: Media Witch Hunt](https://www.stnewhorizons.org/ai/events/preftl_espionage.1006.md) (`preftl_espionage.1006`) <- **this event**

## Flags set by this event

`rogue_agent_chain_rogue_active_2`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
