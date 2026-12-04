# STH_borg.1005

- **Type:** Event
- **ID:** `STH_borg.1005`
- **Listed in:** [Events > STH_borg](https://www.stnewhorizons.org/ai/events/groups/sth-borg.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg&selectedEvent=STH_borg.1005](https://www.stnewhorizons.org/events.html?namespace=STH_borg&selectedEvent=STH_borg.1005)

## Properties

- **Event type:** Situation (`situation_event`)
- **Namespace:** `STH_borg` (faction: borg, category: misc, 98 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_borg_mechanics_events.txt`

## Trigger Conditions

The event can only fire if:

- **The owner:**
  - Is Borg Empire: **yes**
  - **For any owned planet where:**
    - Planet class is **Unicomplex Section**
    - **The star system:**
      - **Any one of:**
        - **None of the following:**
          - **Any System Planet:**
            - Has Carrier Flag: Unicomplex Part 1
        - **None of the following:**
          - **Any System Planet:**
            - Has Carrier Flag: Unicomplex Part 2
        - **None of the following:**
          - **Any System Planet:**
            - Has Carrier Flag: Unicomplex Part 3
        - **None of the following:**
          - **Any System Planet:**
            - Has Carrier Flag: Unicomplex Part 4
        - **None of the following:**
          - **Any System Planet:**
            - Has Carrier Flag: Unicomplex Part 5
      - **None of the following:**
        - **Any System Megastructure:**
          - Is Megastructure Type: Unfinished Unicomplex Section
      - **None of the following:**
        - **For any ship in system where:**
          - **The fleet:**
            - **The owner:**
              - Is at war with The root scope
      - **None of the following:**
        - **For any ship in system where:**
          - **The fleet:**
            - **The owner:**
              - Is Hostile: Root

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - **Pick a random system:**
    - **Where:**
      - **Any System Planet:**
        - Planet class is **Unicomplex Section**
      - **Any one of:**
        - **None of the following:**
          - **Any System Planet:**
            - Has Carrier Flag: Unicomplex Part 1
        - **None of the following:**
          - **Any System Planet:**
            - Has Carrier Flag: Unicomplex Part 2
        - **None of the following:**
          - **Any System Planet:**
            - Has Carrier Flag: Unicomplex Part 3
        - **None of the following:**
          - **Any System Planet:**
            - Has Carrier Flag: Unicomplex Part 4
        - **None of the following:**
          - **Any System Planet:**
            - Has Carrier Flag: Unicomplex Part 5
      - **None of the following:**
        - **Any System Megastructure:**
          - Is Megastructure Type: Unfinished Unicomplex Section
    - **Random System Planet:**
      - **Where:**
        - **Any one of:**
          - **Not:** Has Carrier Flag: Unicomplex Part 1
          - **Not:** Has Carrier Flag: Unicomplex Part 2
          - **Not:** Has Carrier Flag: Unicomplex Part 3
          - **Not:** Has Carrier Flag: Unicomplex Part 4
          - **Not:** Has Carrier Flag: Unicomplex Part 5
        - **None of the following:**
          - **Any System Megastructure:**
            - Is Megastructure Type: Unfinished Unicomplex Section
      - Remember this as target *"unimatrix_planet"*
    - **If the following is true:**
      - **None of the following:**
        - **Any System Planet:**
          - Has Carrier Flag: Unicomplex Part 1
    - **Then do:**
      - **Spawn Megastructure:**
        - Name: Unicomplex Expansion Location
        - Type: Unfinished Unicomplex Section
        - +0 Orbit Angle
        - +0 Orbit Distance
        - Owner: From
        - Graphical Culture: Fromfrom
        - Planet: Event Target:Unimatrix Planet
    - **Otherwise, if:**
      - **None of the following:**
        - **Any System Planet:**
          - Has Carrier Flag: Unicomplex Part 2
    - **Then do:**
      - **Spawn Megastructure:**
        - Name: Unicomplex Expansion Location
        - Type: Unfinished Unicomplex Section
        - +90 Orbit Angle
        - +100 Orbit Distance
        - Owner: From
        - Graphical Culture: Fromfrom
        - Planet: Event Target:Unimatrix Planet
    - **Otherwise, if:**
      - **None of the following:**
        - **Any System Planet:**
          - Has Carrier Flag: Unicomplex Part 3
    - **Then do:**
      - **Spawn Megastructure:**
        - Name: Unicomplex Expansion Location
        - Type: Unfinished Unicomplex Section
        - +180 Orbit Angle
        - +100 Orbit Distance
        - Owner: From
        - Graphical Culture: Fromfrom
        - Planet: Event Target:Unimatrix Planet
    - **Otherwise, if:**
      - **None of the following:**
        - **Any System Planet:**
          - Has Carrier Flag: Unicomplex Part 4
    - **Then do:**
      - **Spawn Megastructure:**
        - Name: Unicomplex Expansion Location
        - Type: Unfinished Unicomplex Section
        - +270 Orbit Angle
        - +100 Orbit Distance
        - Owner: From
        - Graphical Culture: Fromfrom
        - Planet: Event Target:Unimatrix Planet
    - **Otherwise, if:**
      - **None of the following:**
        - **Any System Planet:**
          - Has Carrier Flag: Unicomplex Part 5
    - **Then do:**
      - **Spawn Megastructure:**
        - Name: Unicomplex Expansion Location
        - Type: Unfinished Unicomplex Section
        - +0 Orbit Angle
        - +100 Orbit Distance
        - Owner: From
        - Graphical Culture: Fromfrom
        - Planet: Event Target:Unimatrix Planet

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
