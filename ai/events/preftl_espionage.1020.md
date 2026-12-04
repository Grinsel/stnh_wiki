# \[rogue_agent_planet.GetName\]: Agent Lost

- **Type:** Event
- **ID:** `preftl_espionage.1020`
- **Listed in:** [Events > preftl_espionage](https://www.stnewhorizons.org/ai/events/groups/preftl-espionage.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=preftl_espionage&selectedEvent=preftl_espionage.1020](https://www.stnewhorizons.org/events.html?namespace=preftl_espionage&selectedEvent=preftl_espionage.1020)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `preftl_espionage` (faction: generic, category: misc, 21 events)
- **Title:** \[rogue_agent_planet.GetName\]: Agent Lost (text key `observation.3113.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROMFROM`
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

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
