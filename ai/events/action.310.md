# action.310

- **Type:** Event
- **ID:** `action.310`
- **Listed in:** [Events > action](https://www.stnewhorizons.org/ai/events/groups/action.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=action&selectedEvent=action.310](https://www.stnewhorizons.org/events.html?namespace=action&selectedEvent=action.310)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `action` (faction: generic, category: misc, 78 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `on_action_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The federation:**
  - **Every Member:**
    - **Create Message:**
      - Type: MESSAGE NEW FEDERATION PRESIDENT CHOSEN
      - Localization: The $PRESIDENT|H$ has been chosen as the new President of the $FEDERATION|H$.
      - `days = 60`
      - **Target:** root.capital_scope
      - **Variable:**
        - Type: Name
        - Localization: PRESIDENT
        - Scope: Root
      - **Variable:**
        - Type: Name
        - Localization: Federation
        - Scope: Root.Federation

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
