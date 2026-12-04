# game_start.2

- **Type:** Event
- **ID:** `game_start.2`
- **Listed in:** [Events > game_start](https://www.stnewhorizons.org/ai/events/groups/game-start.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=game_start&selectedEvent=game_start.2](https://www.stnewhorizons.org/events.html?namespace=game_start&selectedEvent=game_start.2)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `game_start` (faction: generic, category: misc, 12 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `game_start.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **For every country:**
  - **Where:**
    - The capital planet exists
  - **For every owned planet:**
    - **Where:**
      - Is the capital world OR Is a colony
      - **None of these:**
        - **The planet:**
          - Has Carrier Flag: Planet Jeraddo
        - **The planet:**
          - Has Carrier Flag: Proxima
        - **The planet:**
          - Has Carrier Flag: Kolmyri
        - **The planet:**
          - Has Carrier Flag: Planet Elaysia
    - **If the following is true:**
      - Has active modifier **Hazardous Weather**
    - **Then do:**
      - Remove modifier **"Hazardous Weather"**
    - **If the following is true:**
      - Has active modifier **Hostile Fauna**
    - **Then do:**
      - Remove modifier **"Hostile Fauna"**
    - **If the following is true:**
      - Has active modifier **Weak Magnetic Field**
    - **Then do:**
      - Remove modifier **"Weak Magnetic Field"**
    - **If the following is true:**
      - Has active modifier **Strong Magnetic Field**
    - **Then do:**
      - Remove modifier **"Strong Magnetic Field"**
    - **If the following is true:**
      - Has active modifier **Unstable Tectonics**
    - **Then do:**
      - Remove modifier **"Unstable Tectonics"**
    - **If the following is true:**
      - Has active modifier **Tidal Locked**
    - **Then do:**
      - Remove modifier **"Tidal Locked"**
    - **If the following is true:**
      - Has active modifier **Chthonian Planet**
    - **Then do:**
      - Remove modifier **"Chthonian Planet"**
    - **If the following is true:**
      - Has active modifier **Asteroid Impacts**
    - **Then do:**
      - Remove modifier **"Asteroid Impacts"**
    - **If the following is true:**
      - Has active modifier **Extensive Moon System**
    - **Then do:**
      - Remove modifier **"Extensive Moon System"**
    - **If the following is true:**
      - Has active modifier **Carbon World**
    - **Then do:**
      - Remove modifier **"Carbon World"**
    - **If the following is true:**
      - Has active modifier **Wild Storms**
    - **Then do:**
      - Remove modifier **"Wild Storms"**
    - **If the following is true:**
      - Has active modifier **Low Gravity**
    - **Then do:**
      - Remove modifier **"Low Gravity"**
    - **If the following is true:**
      - Has active modifier **High Gravity**
    - **Then do:**
      - Remove modifier **"High Gravity"**
    - **If the following is true:**
      - Has active modifier **High Quality Minerals**
    - **Then do:**
      - Remove modifier **"High Quality Minerals"**
    - **If the following is true:**
      - Has active modifier **Exceptional Quality Minerals**
    - **Then do:**
      - Remove modifier **"Exceptional Quality Minerals"**
    - **If the following is true:**
      - Has active modifier **Poor Quality Minerals**
    - **Then do:**
      - Remove modifier **"Poor Quality Minerals"**
    - **If the following is true:**
      - Has active modifier **Titanic Life**
    - **Then do:**
      - Remove modifier **"Titanic Life"**
    - **If the following is true:**
      - Has active modifier **Poor Quality Minerals**
    - **Then do:**
      - Remove modifier **"Poor Quality Minerals"**
    - **If the following is true:**
      - Has active modifier **Asteroid Belt**
    - **Then do:**
      - Remove modifier **"Asteroid Belt"**
    - **If the following is true:**
      - Has active modifier **Natural Beauty**
    - **Then do:**
      - Remove modifier **"Natural Beauty"**
    - **If the following is true:**
      - Has active modifier **Atmospheric Aphrodisiac**
    - **Then do:**
      - Remove modifier **"Atmospheric Aphrodisiac"**
    - **If the following is true:**
      - Has active modifier **Atmospheric Hallucinogen**
    - **Then do:**
      - Remove modifier **"Atmospheric Hallucinogen"**
    - **If the following is true:**
      - Has active modifier **Lush**
    - **Then do:**
      - Remove modifier **"Lush"**
    - **If the following is true:**
      - Has active modifier **Bleak**
    - **Then do:**
      - Remove modifier **"Bleak"**
    - **If the following is true:**
      - Has active modifier **Irradiated**
    - **Then do:**
      - Remove modifier **"Irradiated"**

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_press_begin`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
