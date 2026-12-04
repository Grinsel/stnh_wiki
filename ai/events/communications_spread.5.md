# communications_spread.5

- **Type:** Event
- **ID:** `communications_spread.5`
- **Listed in:** [Events > communications_spread](https://www.stnewhorizons.org/ai/events/groups/communications-spread.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=communications_spread&selectedEvent=communications_spread.5](https://www.stnewhorizons.org/events.html?namespace=communications_spread&selectedEvent=communications_spread.5)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `communications_spread` (faction: generic, category: misc, 3 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `communications_spread.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - **Every System Planet:**
    - **Where:**
      - The controller exists
      - **The controller:**
        - **None of these:**
          - Is the same as The root scope
          - Is the same as The root scope -> The source's source
          - Country type is **Primitive**
    - **The controller:**
      - Establish Communications No Message: Root

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
