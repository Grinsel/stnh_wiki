# awareness.145

- **Type:** Event
- **ID:** `awareness.145`
- **Listed in:** [Events > awareness](https://www.stnewhorizons.org/ai/events/groups/awareness.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=awareness&selectedEvent=awareness.145](https://www.stnewhorizons.org/events.html?namespace=awareness&selectedEvent=awareness.145)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `awareness` (faction: generic, category: war, 13 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `pre_ftl_awareness_events.txt`

## Trigger Conditions

The event can only fire if:

- **The source -> The star system:**
  - **Any System Planet Colony:**
    - The owner exists
    - **The owner:**
      - Is a primitive civilization
      - Has Awareness: fewer than 100

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source -> The star system:**
  - **Every System Planet Colony:**
    - **Where:**
      - The owner exists
      - **The owner:**
        - Is a primitive civilization
        - Has Awareness: fewer than 100
    - **The owner:**
      - **Add Age Based Awareness Effect:**
        - +5 AWARENESS

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
