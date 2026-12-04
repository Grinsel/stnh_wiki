# \[rogue_agent_planet.GetName\]: Rogue Agent

- **Type:** Event
- **ID:** `preftl_espionage.1001`
- **Listed in:** [Events > preftl_espionage](https://www.stnewhorizons.org/ai/events/groups/preftl-espionage.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=preftl_espionage&selectedEvent=preftl_espionage.1001](https://www.stnewhorizons.org/events.html?namespace=preftl_espionage&selectedEvent=preftl_espionage.1001)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `preftl_espionage` (faction: generic, category: misc, 21 events)
- **Title:** \[rogue_agent_planet.GetName\]: Rogue Agent (text key `observation.3101.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:rogue_agent_planet`
- **Picture:** `GFX_evt_infiltration_neutral` ([image](https://www.stnewhorizons.org/pictures/infiltration_neutral.webp))
- **Source file:** `first_contact_dlc_espionage_events.txt`

## Description

Our Spymaster on \[rogue_agent_planet.GetName\], \[rogue_agent_spymaster.GetName\], has gone rogue! The poor, misguided fool has apparently been smitten by a \[rogue_agent_country.GetSpeciesName\], and the two of them have eloped to parts unknown on the \[rogue_agent_planet.GetPlanetMoon\]'s surface.

We are as yet uncertain whether our $role_spymaster$ has revealed \[rogue_agent_spymaster.GetHerHis\] true alien nature to \[rogue_agent_spymaster.GetHimHer\] love interest or if \[rogue_agent_spymaster.GetHeShe\] \[rogue_agent_spymaster.GetIsAre\] still posing as a \[rogue_agent_country.GetSpeciesName\]. Needless to say this is a tremendous security breach - we should do everything in our power to bring our rogue agent back and give \[rogue_agent_spymaster.GetHimHer\] some much-needed psychiatric care.

## Trigger Conditions

The event can only fire if:

- Target "rogue agent country" exists
- **Target "rogue agent planet":**
  - Has Observation Outpost: **yes**

## Options (1)

1. This will set us back.

## Option 1 of 1: This will set us back.

Button text key: `observation.3101.a`

## After Effects

Executed after the player has picked an option (whichever it is):

- ***Behind the scenes:***
  - Trigger event [preftl_espionage.1002](https://www.stnewhorizons.org/ai/events/preftl_espionage.1002.md) after 1 days (random delay up to 15 days)

## Triggered By (1)

Events that fire this event:

- [`preftl_espionage.1000`](https://www.stnewhorizons.org/ai/events/preftl_espionage.1000.md) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [\[rogue_agent_planet.GetName\]: Incoming Transmission](https://www.stnewhorizons.org/ai/events/preftl_espionage.1002.md) (`preftl_espionage.1002`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 13 events linked by triggering. Chain start: [`preftl_espionage.2`](https://www.stnewhorizons.org/ai/events/preftl_espionage.2.md); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`preftl_espionage.2`](https://www.stnewhorizons.org/ai/events/preftl_espionage.2.md)
- depth 1: [`preftl_espionage.1000`](https://www.stnewhorizons.org/ai/events/preftl_espionage.1000.md)
- depth 2: [\[rogue_agent_planet.GetName\]: Rogue Agent](https://www.stnewhorizons.org/ai/events/preftl_espionage.1001.md) (`preftl_espionage.1001`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
