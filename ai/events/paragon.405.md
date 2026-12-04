# paragon.405

- **Type:** Event
- **ID:** `paragon.405`
- **Listed in:** [Events > paragon](https://www.stnewhorizons.org/ai/events/groups/paragon.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=paragon&selectedEvent=paragon.405](https://www.stnewhorizons.org/events.html?namespace=paragon&selectedEvent=paragon.405)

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
  - **Not:** Country flag *"has_picked_tr_statecraft_inspiring_agendas"* is set
  - Has adopted tradition **Inspiring Agendas**
- **Then do:**
  - Set country flag *"has_picked_tr_statecraft_inspiring_agendas"*
  - **Create Message:**
    - Type: COUNCIL AGENDA AVAILABLE
    - Localization: The Agendas Rightful Claims, and Oppose the Fallen have been unlocked.
    - `days = 30`

## Flags set by this event

`has_picked_tr_statecraft_inspiring_agendas`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
