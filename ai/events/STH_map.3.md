# STH_map.3

- **Type:** Event
- **ID:** `STH_map.3`
- **Listed in:** [Events > STH_map](https://www.stnewhorizons.org/ai/events/groups/sth-map.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_map&selectedEvent=STH_map.3](https://www.stnewhorizons.org/events.html?namespace=STH_map&selectedEvent=STH_map.3)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_map` (faction: generic, category: misc, 3 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_map_setup.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **For every system:**
  - **If the following is true:**
    - Star flag *"amoeba_1_system"* is set
  - **Then do:**
    - **Randomly choose one of:**
      - **99:**
      - **1:**
        - Create Amoeba Country: **yes**
        - **Random System Planet:**
          - **Where:**
            - Is Star: **no**
          - **Target "amoeba country":**
            - **Create a new fleet:**
              - Name: Space Amoeba
              - **Effect:**
                - Transfer ownership to: Target "amoeba country"
                - **Repeat while:**
                  - `count = 20`
                  - **Create a new ship:**
                    - Name:
                    - Design: NAME Large Space Organism Zebra
                - +3 Set Formation Scale
                - Set Location: PREVPREV
                - Set Fleet Stance: Aggressive
                - Set Aggro Range Measure From: Self
                - +100 Set Aggro Range
      - **1:**
        - Create Amoeba Country: **yes**
        - **Random System Planet:**
          - **Where:**
            - Is Star: **no**
          - **Target "amoeba country":**
            - **Create a new fleet:**
              - Name: Gormagander
              - **Effect:**
                - Transfer ownership to: Target "amoeba country"
                - **Repeat while:**
                  - `count = 4`
                  - **Create a new ship:**
                    - Name:
                    - Design: NAME Tiyanki Cow
                - **Repeat while:**
                  - `count = 1`
                  - **Create a new ship:**
                    - Name:
                    - Design: NAME Tiyanki Hatchling
                - +3 Set Formation Scale
                - Set Location: PREVPREV
                - Set Fleet Stance: Aggressive
                - Set Aggro Range Measure From: Self
                - +100 Set Aggro Range

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
