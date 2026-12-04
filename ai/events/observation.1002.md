# Abduction Successful

- **Type:** Event
- **ID:** `observation.1002`
- **Listed in:** [Events > observation](https://www.stnewhorizons.org/ai/events/groups/observation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=observation&selectedEvent=observation.1002](https://www.stnewhorizons.org/events.html?namespace=observation&selectedEvent=observation.1002)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `observation` (faction: generic, category: misc, 105 events)
- **Title:** Abduction Successful (text key `observation.1002.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:pre_ftl_country`
- **Picture:** `GFX_evt_society_research` ([image](https://www.stnewhorizons.org/pictures/society_research.webp))
- **Source file:** `observation_events.txt`

## Description

Our agents have successfully abducted the \[owner.GetPreFTLLower\] scientist from \[pre_ftl_country.GetName\]! One of our ground shuttles intercepted \[abducted_scientist.GetHisHer\] motorcar as \[abducted_scientist.GetHeShe\] was returning home from work late at night, and disabled it with an EMP blast.

The scientist was temporarily paralyzed and brought into the shuttle, while the memories of \[abducted_scientist.GetHisHer\] bodyguard detail were wiped. We are confident in our ability to "convince" the good scientist to work for us.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **FROMFROMFROM:**
  - Remove Situation Flag: Has Ongoing Observation Event Chain
  - **The owner:**
    - Remember this as target *"pre_ftl_country"*
    - **The capital planet:**
      - Remember this as target *"pre_ftl_planet"*
    - **The capital planet -> Observation Outpost:**
      - Set Event Locked: **no**
- `event_target:abducted_scientist = true`
- *@event_target = true*
- **Pre Ftl Country:**
  - Remember this as target *"abducted_scientist"*
- **The owner:**
  - Remember this as target *"observation_post_owner"*

## Options (1)

1. Excellent.

## Option 1 of 1: Excellent.

Button text key: `EXCELLENT`

**Tooltip:** *Gain a Level 6 \[pre_ftl_country.GetSpeciesName\] Scientist with the Spark of Genius trait.* (key `observation.1002.tt`)

### Effects

- **The owner:**
  - **Clone a leader:**
    - **Target:** event_target:abducted_scientist
    - Class: Scientist
  - **Observation Breach Effect:**
    - RESOLUTION: Non-Interference Act
- ***Behind the scenes:***
  - Clear Global Event Target: Abducted Scientist
  - *@event_target = true*
  - `pre_ftl_country = true`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
