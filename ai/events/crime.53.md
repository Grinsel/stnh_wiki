# crime.53

- **Type:** Event
- **ID:** `crime.53`
- **Listed in:** [Events > crime](https://www.stnewhorizons.org/ai/events/groups/crime.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=crime&selectedEvent=crime.53](https://www.stnewhorizons.org/events.html?namespace=crime&selectedEvent=crime.53)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `crime` (faction: generic, category: misc, 5 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `crime_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned planet:**
  - **Where:**
    - Has active modifier **Drone Corruption**
    - **None of the following:**
      - **The planet:**
        - Has Carrier Flag: Planet Crime Flag
  - **Randomly choose one of:**
    - **200:**
    - **10:**
      - **The planet:**
        - **Carrier Event:**
          - Id: Crime.550
          - `days = 1`
          - +300
    - **10:**
      - **The planet:**
        - **Carrier Event:**
          - Id: Crime.551
          - `days = 1`
          - +300
    - **5:**
      - **The planet:**
        - **Carrier Event:**
          - Id: Crime.552
          - `days = 1`
          - +300

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
