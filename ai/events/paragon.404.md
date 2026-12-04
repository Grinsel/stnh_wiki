# paragon.404

- **Type:** Event
- **ID:** `paragon.404`
- **Listed in:** [Events > paragon](https://www.stnewhorizons.org/ai/events/groups/paragon.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=paragon&selectedEvent=paragon.404](https://www.stnewhorizons.org/events.html?namespace=paragon&selectedEvent=paragon.404)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `paragon` (faction: generic, category: misc, 26 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `paragon_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - **The owner:**
    - Has active modifier **Superior Infrastructure Agenda**
- **Then do:**
  - **Every System Within Border:**
    - **Every System Planet:**
      - **Where:**
        - Is a colony
        - Is owned by The root scope -> The owner
        - Has Carrier Flag: Superior Colonies Can Be Boosted
      - Remove planet flag *"superior_colonies_can_be_boosted"*
      - Apply modifier **"Superior Infrastructure Support"** for 3600 days

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
