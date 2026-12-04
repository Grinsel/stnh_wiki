# crime.0

- **Type:** Event
- **ID:** `crime.0`
- **Listed in:** [Events > crime](https://www.stnewhorizons.org/ai/events/groups/crime.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=crime&selectedEvent=crime.0](https://www.stnewhorizons.org/events.html?namespace=crime&selectedEvent=crime.0)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `crime` (faction: generic, category: misc, 5 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `crime_events.txt`

## Trigger Conditions

The event can only fire if:

- Has Normal Events: **yes**
- Is a normal country

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **For every owned planet:**
  - **Where:**
    - Is a colony
    - Is Under Colonization: **no**
    - Pops on planet: more than 4
    - **None of these:**
      - **The planet:**
        - Has Carrier Flag: Criminal Underworld Event Up
      - Has active modifier **Increased Benefits**
      - Has active modifier **Activity Program**
      - Has active modifier **Standby Mode**
      - Has active modifier **Criminal Underworld**
      - Has active modifier **Drone Deviancy**
      - Has active modifier **Drone Corruption**
      - Has active modifier **Gang Wars**
      - Has active modifier **Center of Drug Trade**
      - Has active modifier **Mob Rule**
    - **None of the following:**
      - **The planet:**
        - Has Carrier Flag: Criminal Underworld Disappeared
    - **Any one of:**
      - **All of:**
        - **Count Owned Pop Amount:**
          - **Where:**
            - Is Unemployed: **yes**
            - **None of these:**
              - **Has Living Standard:**
                - Type: Utopian Abundance
              - **Has Living Standard:**
                - Type: Social Welfare
              - **Has Living Standard:**
                - Type: Shared Burdens
          - Count: more than 300
        - **The owner:**
          - Is not a Gestalt Consciousness
      - **All of:**
        - **Count Owned Pop Amount:**
          - **Where:**
            - Is Unemployed: **yes**
            - **None of the following:**
              - **Has Living Standard:**
                - Type: A Perfect State
          - Count: more than 1000
        - **The owner:**
          - Is a Gestalt Consciousness
  - **Carrier Event:**
    - Id: Crime.1
    - `days = 30`
    - +10

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
