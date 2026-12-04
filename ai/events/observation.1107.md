# \[pre_ftl_planet.GetName\]: Failed Strike

- **Type:** Event
- **ID:** `observation.1107`
- **Listed in:** [Events > observation](https://www.stnewhorizons.org/ai/events/groups/observation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=observation&selectedEvent=observation.1107](https://www.stnewhorizons.org/events.html?namespace=observation&selectedEvent=observation.1107)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `observation` (faction: generic, category: misc, 105 events)
- **Title:** \[pre_ftl_planet.GetName\]: Failed Strike (text key `observation.1107.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:pre_ftl_planet`
- **Picture:** `GFX_evt_ground_combat` ([image](https://www.stnewhorizons.org/pictures/ground_combat.webp))
- **Source file:** `observation_events.txt`

## Description

Our mission to destroy the main base of the \[pre_ftl_country.Owner.GetSpeciesName\] supranational task force failed miserably! Several of the shuttles carrying our strike team were brought down by hidden anti-aircraft emplacements before they even made it to the base. The remaining operatives met with unexpectedly stiff resistance when they eventually reached the base entrance.

In light of approaching \[pre_ftl_country.Owner.GetSpeciesName\] reinforcements, the strike team commander finally gave the order to retreat. Unfortunately, as our exfiltration shuttles were blasting their way into orbit, a massive formation of atmospheric fighters intercepted them. Losses were heavy.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **FROMFROM:**
  - Remember this as target *"pre_ftl_planet"*
  - **The owner:**
    - Remember this as target *"pre_ftl_country"*

## Options (1)

1. This is a disaster!

## Option 1 of 1: This is a disaster!

Button text key: `observation.1107.a`

### Effects

- **Target "pre ftl country":**
  - +10 Add Awareness
- ***Behind the scenes:***
  - **Target "pre ftl country":**
    - **Random Situation:**
      - **Where:**
        - Is Situation Type: Technological Progression
      - Remove Situation Flag: Has Ongoing Observation Event Chain
    - **The capital planet -> Observation Outpost:**
      - Set Event Locked: **no**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
