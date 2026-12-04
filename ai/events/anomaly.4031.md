# Special Project Completed

- **Type:** Event
- **ID:** `anomaly.4031`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.4031](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.4031)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** Special Project Completed (text key `PROJECT_COMPLETE`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROMFROMFROM`
- **Picture:** `GFX_evt_sapient_AI` ([image](https://www.stnewhorizons.org/pictures/sapient_AI.webp))
- **Source file:** `anomaly_events_5.txt`

## Description

Thankfully we were able to reprogram the AI before it turned on us. It has been repurposed to commandeer ships in our fleet, and could act as a sort of Commander if we so choose. The AI has been transported to our homeworld, awaiting assignment.

## Options (1)

1. Excellent.

## Option 1 of 1: Excellent.

Button text key: `EXCELLENT`

### Effects

- **The owner:**
  - **Create a new species:**
    - Name: NAME AI
    - Class: Machine
    - Portrait:
    - Traits:
  - **Create a new leader:**
    - Class: Commander
    - Species: Last Created
    - Name: NAME 0101010111
    - +3 Skill
    - **Traits:**
      - Trait: Aggressive
      - Trait: Fleet Logistician
    - Event Leader: **yes**
  - **The newly created leader:**
    - +1 Set Age

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
