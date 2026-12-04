# awareness.200

- **Type:** Event
- **ID:** `awareness.200`
- **Listed in:** [Events > awareness](https://www.stnewhorizons.org/ai/events/groups/awareness.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=awareness&selectedEvent=awareness.200](https://www.stnewhorizons.org/events.html?namespace=awareness&selectedEvent=awareness.200)

## Properties

- **Event type:** Situation (`situation_event`)
- **Namespace:** `awareness` (faction: generic, category: war, 13 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `pre_ftl_awareness_events.txt`

## Trigger Conditions

The event can only fire if:

- **The owner:**
  - **Not:** Country flag *"recent_awareness_decay"* is set
  - Is a primitive civilization
  - Has Awareness: more than 10
  - Has Awareness: fewer than 100
  - **Not:** Country flag *"freeze_awareness_decay"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - **Subtract Age Based Awareness Effect:**
    - +1 AWARENESS

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
