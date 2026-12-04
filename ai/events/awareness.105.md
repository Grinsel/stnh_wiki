# awareness.105

- **Type:** Event
- **ID:** `awareness.105`
- **Listed in:** [Events > awareness](https://www.stnewhorizons.org/ai/events/groups/awareness.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=awareness&selectedEvent=awareness.105](https://www.stnewhorizons.org/events.html?namespace=awareness&selectedEvent=awareness.105)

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

- Country type is **Fail text**
- **FROMFROM -> The star system:**
  - **Any System Planet Colony:**
    - The owner exists
    - **The owner:**
      - Is a primitive civilization
      - Has Awareness: fewer than 100

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **FROMFROM -> The star system:**
  - **Every System Planet Colony:**
    - **Where:**
      - The owner exists
      - **The owner:**
        - Is a primitive civilization
        - Has Awareness: fewer than 100
    - **The owner:**
      - **Add Age Based Awareness Effect:**
        - +5 AWARENESS

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_space_battle_won`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
