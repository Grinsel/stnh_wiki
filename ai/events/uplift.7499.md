# uplift.7499

- **Type:** Event
- **ID:** `uplift.7499`
- **Listed in:** [Events > uplift](https://www.stnewhorizons.org/ai/events/groups/uplift.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=uplift&selectedEvent=uplift.7499](https://www.stnewhorizons.org/events.html?namespace=uplift&selectedEvent=uplift.7499)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `uplift` (faction: generic, category: misc, 2 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `uplifting_events.txt`

## Trigger Conditions

The event can only fire if:

- Is a normal country
- Is Borg Empire: **no**
- Is Machine Country: **no**
- Is Undine Empire: **no**
- **Resource Stockpile Compare:**
  - Resource: Energy Credits
  - Value: at least 300

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned planet:**
  - **Where:**
    - **None of the following:**
      - **The planet:**
        - Has Carrier Flag: Chainblocked
    - **Any Owned Pop Group:**
      - Is not sapient
  - **Randomly choose one of:**
    - **40:**
      - **The planet:**
        - **Carrier Event:**
          - Id: Uplift.7500
          - `days = 90`
          - +20
    - **40:**
      - **The planet:**
        - **Carrier Event:**
          - Id: Uplift.7510
          - `days = 90`
          - +20
    - **10:**
      - **The planet:**
        - **Carrier Event:**
          - Id: Uplift.7520
          - `days = 90`
          - +20

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
