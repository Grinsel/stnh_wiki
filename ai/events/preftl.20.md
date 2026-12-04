# preftl.20

- **Type:** Event
- **ID:** `preftl.20`
- **Listed in:** [Events > preftl](https://www.stnewhorizons.org/ai/events/groups/preftl.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.20](https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.20)

## Properties

- **Event type:** Situation (`situation_event`)
- **Namespace:** `preftl` (faction: generic, category: misc, 111 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `first_contact_dlc_situation_events.txt`

## Trigger Conditions

The event can only fire if:

- **The owner:**
  - Country type is **Primitive**
  - Country flag *"preftl_societal_enlightenment_pact"* is set OR Country flag *"preftl_espionage_operation_recent_shift_ethic_target"* is set
  - **The capital planet:**
    - **Any Owned Pop Group:**
      - **The owner:**
        - **Not:** Has Ethos: Prev

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - **Fire On Action:**
    - On Action: On Pre Ftl Pop Ethic Shift

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
