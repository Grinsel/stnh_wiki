# Special Project Failed

- **Type:** Event
- **ID:** `anomaly_failure.4031`
- **Listed in:** [Events > anomaly_failure](https://www.stnewhorizons.org/ai/events/groups/anomaly-failure.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly_failure&selectedEvent=anomaly_failure.4031](https://www.stnewhorizons.org/events.html?namespace=anomaly_failure&selectedEvent=anomaly_failure.4031)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `anomaly_failure` (faction: generic, category: anomaly, 13 events)
- **Title:** Special Project Failed (text key `PROJECT_FAILURE`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `fromfrom`
- **Picture:** `GFX_evt_sapient_AI` ([image](https://www.stnewhorizons.org/pictures/sapient_AI.webp))
- **Source file:** `failures.txt`

## Description

We were unable to stall the fleet AI on \[From.From.GetName\]. Their ancient ships are taking to the skies and beyond, looking for the next battle according to their programmed parameters.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Create a new country:**
  - Name: NAME Ancient AI
  - Type: Faction
  - Auto Delete: **yes**
- **The newly created country:**
  - Remember this as target *"ancient_ship_ai"*
  - **Set Faction Hostility:**
    - Become hostile towards yes
  - **Create a new leader:**
    - Class: Commander
    - Species: Last Created
    - Name: NAME 01000001 01001001
    - +2 Skill
    - **Traits:**
      - Trait: Aggressive
      - Trait: Fleet Logistician
    - Event Leader: **yes**
  - **Create a new fleet:**
    - Name: NAME Ancient AI Fleet
    - **Effect:**
      - Transfer ownership to: The previous scope
      - Assign leader: last_created_leader
      - **Create a new ship:**
        - Name: NAME 00110001
        - Design: Beta
        - Graphical Culture: Fallen Empire 01
      - **Create a new ship:**
        - Name: NAME 00110010
        - Design: Gamma
        - Graphical Culture: Fallen Empire 01
      - **Create a new ship:**
        - Name: NAME 00110011
        - Design: Gamma
        - Graphical Culture: Fallen Empire 01
      - **Create a new ship:**
        - Name: NAME 00110100
        - Design: Gamma
        - Graphical Culture: Fallen Empire 01
      - **Create a new ship:**
        - Name: NAME 00110101
        - Design: Gamma
        - Graphical Culture: Fallen Empire 01
      - Set Location: Fromfrom

## Options (1)

1. The rage of the machine is worth fearing.

## Option 1 of 1: The rage of the machine is worth fearing.

Button text key: `anomaly_failure.4031.a`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
