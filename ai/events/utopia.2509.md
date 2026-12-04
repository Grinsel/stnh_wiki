# utopia.2509

- **Type:** Event
- **ID:** `utopia.2509`
- **Listed in:** [Events > utopia](https://www.stnewhorizons.org/ai/events/groups/utopia.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=utopia&selectedEvent=utopia.2509](https://www.stnewhorizons.org/events.html?namespace=utopia&selectedEvent=utopia.2509)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `utopia` (faction: generic, category: misc, 102 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `utopia_on_action_events.txt`

## Trigger Conditions

The event can only fire if:

- **The source:**
  - **The species:**
    - Has trait **Erudite**
    - **None of these:**
      - Has trait **Cybernetic**
      - Has trait **Psionic**
      - Has trait **Latent Psionic**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Gain trait: **Erudite**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
