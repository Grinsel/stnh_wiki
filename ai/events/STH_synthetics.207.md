# STH_synthetics.207

- **Type:** Event
- **ID:** `STH_synthetics.207`
- **Listed in:** [Events > STH_synthetics](https://www.stnewhorizons.org/ai/events/groups/sth-synthetics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_synthetics&selectedEvent=STH_synthetics.207](https://www.stnewhorizons.org/events.html?namespace=STH_synthetics&selectedEvent=STH_synthetics.207)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_synthetics` (faction: generic, category: misc, 79 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_synthetic_revolution_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Repeat while:**
  - `count = 6`
  - **Pick a random system:**
    - **Where:**
      - **Not:** Star flag *"android_homeworld"* is set
    - **Create a new fleet:**
      - Name: Admonition AI Invasion Fleet
      - **Settings:**
        - Ai Ignore Strength: **yes**
    - **The newly created fleet:**
      - Transfer ownership to: Target "awakened synthetics"
      - **Create a new ship:**
        - Name:
        - Design: Alpha
        - Graphical Culture: Fallen Machine Empire 01
      - **Create a new ship:**
        - Name:
        - Design: Beta
        - Graphical Culture: Fallen Machine Empire 01
      - **Create a new ship:**
        - Name:
        - Design: Beta
        - Graphical Culture: Fallen Machine Empire 01
      - **Create a new ship:**
        - Name:
        - Design: Beta
        - Graphical Culture: Fallen Machine Empire 01
      - **Create a new ship:**
        - Name:
        - Design: Gamma
        - Graphical Culture: Fallen Machine Empire 01
      - **Queue Actions:**
        - **Find Closest Planet:**
          - **Found Planet:**
            - Move To: THIS

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
