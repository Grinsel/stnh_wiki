# STH_dominion_flavour.4

- **Type:** Event
- **ID:** `STH_dominion_flavour.4`
- **Listed in:** [Events > STH_dominion_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-dominion-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dominion_flavour&selectedEvent=STH_dominion_flavour.4](https://www.stnewhorizons.org/events.html?namespace=STH_dominion_flavour&selectedEvent=STH_dominion_flavour.4)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_dominion_flavour` (faction: dominion, category: misc, 120 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_dominion_flavour_events.txt`

## Trigger Conditions

The event can only fire if:

- Country flag *"the_dominion"* is set
- **FROM:**
  - **The species:**
    - Species class is **Morphogenic** OR Species class is **Gene-Engineered** OR Species class is **Gene-Engineered**
  - **Not:** Has trait **No replace temp**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - **FROM:**
    - **The species:**
      - Species class is **Morphogenic**
  - Target "vortaSpecies" exists
- **Then do:**
  - **If the following is true:**
    - **Any Pool Leader:**
      - Is the same as FROM
  - **Then do:**
    - **Randomly choose one of:**
      - **60:**
        - **If the following is true:**
          - **FROM:**
            - Leader Class: Official
        - **Then do:**
          - **Create a new leader:**
            - Name:
            - Species: Event Target:VortaSpecies
            - Class: Official
            - +1 Skill
            - **Effect:**
              - Recruitable: **no**
              - Recruitable: **yes**
        - **Otherwise, if:**
          - **FROM:**
            - Leader Class: Scientist
        - **Then do:**
          - **Create a new leader:**
            - Name:
            - Species: Event Target:VortaSpecies
            - Class: Scientist
            - +1 Skill
            - **Effect:**
              - Recruitable: **no**
              - Recruitable: **yes**
        - **Otherwise, if:**
          - **FROM:**
            - Is Stnh Commander: **yes**
        - **Then do:**
          - **Create a new leader:**
            - Name:
            - Species: Event Target:VortaSpecies
            - Class: Commander
            - +1 Skill
            - **Effect:**
              - Recruitable: **no**
              - Recruitable: **yes**
        - **FROM:**
          - **Kill leader:**
            - Show Notification: **no**
      - **40:**
        - **Modifier:**
          - `add = 0`
          - *Never*
- **If the following is true:**
  - **FROM:**
    - **The species:**
      - Species class is **Gene-Engineered**
    - **Not:** Gender: Male
- **Then do:**
  - **FROM:**
    - Set Gender: Male
    - Rename to **""**
- **If the following is true:**
  - Global flag *"game_started"* is set
  - Target "vortaSpecies" exists
- **Then do:**
  - **For every owned leader:**
    - **If the following is true:**
      - Leader Class: Official
      - **The species:**
        - Species class is **Gene-Engineered**
    - **Then do:**
      - Change Species: Event Target:VortaSpecies
      - Rename to **""**
    - **Otherwise, if:**
      - Leader Class: Scientist
      - **The species:**
        - Species class is **Gene-Engineered**
    - **Then do:**
      - Change Species: Event Target:VortaSpecies
      - Rename to **""**
  - **Every Pool Leader:**
    - **If the following is true:**
      - Leader Class: Official
      - **The species:**
        - Species class is **Gene-Engineered**
    - **Then do:**
      - Change Species: Event Target:VortaSpecies
      - Rename to **""**
    - **Otherwise, if:**
      - Leader Class: Scientist
      - **The species:**
        - Species class is **Gene-Engineered**
    - **Then do:**
      - Change Species: Event Target:VortaSpecies
      - Rename to **""**
- **If the following is true:**
  - **FROM:**
    - **The species:**
      - Species class is **Gene-Engineered**
  - Target "vortaSpecies" exists
- **Then do:**
  - **If the following is true:**
    - **Any Pool Leader:**
      - Is the same as FROM
  - **Then do:**
    - **If the following is true:**
      - **FROM:**
        - Leader Class: Official
    - **Then do:**
      - **Create a new leader:**
        - Name:
        - Species: Event Target:VortaSpecies
        - Class: Official
        - +1 Skill
        - **Effect:**
          - Recruitable: **no**
          - Recruitable: **yes**
      - **FROM:**
        - **Kill leader:**
          - Show Notification: **no**
    - **Otherwise, if:**
      - **FROM:**
        - Leader Class: Scientist
    - **Then do:**
      - **Create a new leader:**
        - Name:
        - Species: Event Target:VortaSpecies
        - Class: Scientist
        - +1 Skill
        - **Effect:**
          - Recruitable: **no**
          - Recruitable: **yes**
      - **FROM:**
        - **Kill leader:**
          - Show Notification: **no**
- **If the following is true:**
  - **FROM:**
    - **The species:**
      - Species class is **Gene-Engineered**
  - Target "jemHadarSpecies" exists
- **Then do:**
  - **If the following is true:**
    - **Any Pool Leader:**
      - Is the same as FROM
  - **Then do:**
    - **Randomly choose one of:**
      - **75:**
        - **If the following is true:**
          - **FROM:**
            - Is Stnh Commander: **yes**
        - **Then do:**
          - **Create a new leader:**
            - Name:
            - Species: Event Target:JemHadarSpecies
            - Class: Commander
            - +1 Skill
            - **Effect:**
              - Recruitable: **no**
              - Recruitable: **yes**
          - **FROM:**
            - **Kill leader:**
              - Show Notification: **no**
        - **Otherwise, if:**
          - **FROM:**
            - Is Army Leader: **yes**
        - **Then do:**
          - **Create a new leader:**
            - Name:
            - Species: Event Target:JemHadarSpecies
            - Class: Commander
            - +1 Skill
            - **Effect:**
              - Recruitable: **no**
              - Recruitable: **yes**
          - **FROM:**
            - **Kill leader:**
              - Show Notification: **no**
      - **25:**
        - **Modifier:**
          - `add = 0`
          - *Never*

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_leader_spawned`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
