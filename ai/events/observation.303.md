# Smuggler Weapons Trade

- **Type:** Event
- **ID:** `observation.303`
- **Listed in:** [Events > observation](https://www.stnewhorizons.org/ai/events/groups/observation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=observation&selectedEvent=observation.303](https://www.stnewhorizons.org/events.html?namespace=observation&selectedEvent=observation.303)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `observation` (faction: generic, category: misc, 105 events)
- **Title:** Smuggler Weapons Trade (text key `observation.303.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROMFROMFROM`
- **Picture:** `GFX_evt_smugglers_in_bar` ([image](https://www.stnewhorizons.org/pictures/smugglers_in_bar.webp))
- **Source file:** `observation_events.txt`

## Description

We are too late. The smugglers on \[pre_ftl_planet.GetName\] have begun trading modern weapons and crude narcotic stimulants to the local \[GetPreFTLLowerPlural\] in exchange for precious metals and slaves.

Fighting has broken out between various \[GetPreFTLLower\] groups. Due to the high tech weaponry now at their disposal, casualties on both sides have been horrific. The cultural contamination is irreversible at this point.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **FROMFROMFROM:**
  - Remove planet flag *"smuggler_outpost_planet"*
  - **The owner:**
    - **Random Situation:**
      - **Where:**
        - Is Situation Type: Technological Progression
      - Remove Situation Flag: Has Ongoing Observation Event Chain
    - **The capital planet -> Observation Outpost:**
      - Set Event Locked: **no**

## Options (1)

1. This is a disaster.

## Option 1 of 1: This is a disaster.

Button text key: `observation.303.a`

### Effects

- **FROMFROMFROM:**
  - **Weighted Random Owned Pop Group:**
    - Kill Single Pop: **yes**
- **FROMFROMFROM -> The owner:**
  - *\[pre_ftl_country.GetName\]: +50% Technological Progression for 5 Years.*
  - ***Behind the scenes:***
    - Set country flag *"acquired_tech"* (1800 days)

### Flags set

`acquired_tech`

## Flags set by this event

`acquired_tech`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
