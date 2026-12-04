# Diamond in the Rough

- **Type:** Event
- **ID:** `anomaly.4055`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.4055](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.4055)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** Diamond in the Rough (text key `anomaly.4055.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `GFX_evt_physics_research` ([image](https://www.stnewhorizons.org/pictures/physics_research.webp))
- **Source file:** `anomaly_events_5.txt`

## Description

After the study of \[From.GetName\] has concluded, Science Officer \[Root.GetLeaderName\] reports that they have found the planet to be unusually rich in minerals. This discovery was made possible in large part thanks to a certain member of the \[Root.GetName\] crew. \[Root.GetLeaderName\] praises the protégé highly.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Clear Deposits: **yes**

## Options (2)

1. Offer this protégé a Science Officer position.
2. They do good work where they are.

## Option 1 of 2: Offer this protégé a Science Officer position.

Button text key: `anomaly.4055.a`

**Tooltip:** *Gain a new Scientist. Adds resources to \[From.From.GetName\]: +6* (key `anomaly.4055.a.tooltip`)

### Effects

- ***Behind the scenes:***
  - **The owner:**
    - **Create a new leader:**
      - Class: Scientist
      - Species: Owner Species
      - Name:
    - **The newly created leader:**
      - +200 Add Experience
      - **If the following is true:**
        - **Not:** Has trait **Spark of Genius**
      - **Then do:**
        - Gain trait: **Spark of Genius**
  - **FROM:**
    - Add deposit: **Ancient Mine**
    - Add deposit: **Ancient Mine**

## Option 2 of 2: They do good work where they are.

Button text key: `anomaly.4055.b`

**Tooltip:** *Adds resources to \[From.From.GetName\]: +6* (key `anomaly.4055.b.tooltip`)

### Effects

- ***Behind the scenes:***
  - **The root scope:**
    - Apply modifier **"Promising Crew"** for 7200 days
  - **FROM:**
    - Add deposit: **Ancient Mine**
    - Add deposit: **Ancient Mine**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
