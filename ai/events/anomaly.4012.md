# Special Project Completed

- **Type:** Event
- **ID:** `anomaly.4012`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.4012](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.4012)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** Special Project Completed (text key `PROJECT_COMPLETE`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `GFX_evt_smugglers_in_bar` ([image](https://www.stnewhorizons.org/pictures/smugglers_in_bar.webp))
- **Source file:** `anomaly_events_5.txt`

## Description

The ship in orbit around \[From.From.From.GetName\] was not abandoned. The crew is alive, but not well, influenced by some sort of brain parasite. With the help of our scientists they could easily be cured.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- ***Behind the scenes:***
  - **The owner:**
    - Remember this as target *"MyCountry"*
  - **The source (3rd level):**
    - Remove planet flag *"derelict_ship_planet"*
    - **Closest System:**
      - **Where:**
        - space_owner exists
        - **Space Owner:**
          - Country type is **Fail text**
          - **None of these:**
            - Is the same as Target "MyCountry"
            - Has Established Contact: Event Target:MyCountry
      - +10 Min Steps
      - **Space Owner:**
        - Remember this as target *"contact_empire"*

## Options (2)

1. Help them.
2. Let them perish.

## Option 1 of 2: Help them.

Button text key: `anomaly.4012.a`

**Tooltip:** *Establish contact with the aliens.* (key `anomaly.4012.a.tooltip`)

### Effects

- ***Behind the scenes:***
  - **Target "contact empire":**
    - **Set Timed Relation Flag:**
      - Flag: No Coms
      - Who: Event Target:MyCountry
      - `days = 90`
    - Apply opinion modifier *"opinion_crew_saved"* towards Target "MyCountry"
  - **The owner:**
    - Set country flag *"day_0"* (7 days)
    - Establish Communications: Event Target:Contact Empire
    - Trigger event [action.1](https://www.stnewhorizons.org/ai/events/action.1.md) after 1 days
  - **The source's source:**
    - Destroy Ambient Object: This

### Triggers events

- [First Contact](https://www.stnewhorizons.org/ai/events/action.1.md) (`action.1`)

### Flags set

`day_0`

## Option 2 of 2: Let them perish.

Button text key: `anomaly.4012.b`

### Effects

- ***Behind the scenes:***
  - **The source's source:**
    - Destroy Ambient Object: This

## Triggers (1)

Events this event fires:

- [First Contact](https://www.stnewhorizons.org/ai/events/action.1.md) (`action.1`) - from option 1

## Event Chain

Part of a chain of 58 events linked by triggering. Chain start: [Special Project Completed](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.502.md) (`STH_minor_anomaly.502`); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Special Project Completed](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.502.md) (`STH_minor_anomaly.502`)
- depth 1: [First Contact](https://www.stnewhorizons.org/ai/events/action.1.md) (`action.1`)
- depth 2: [Special Project Completed](https://www.stnewhorizons.org/ai/events/anomaly.4012.md) (`anomaly.4012`) <- **this event**

## Flags set by this event

`day_0`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
