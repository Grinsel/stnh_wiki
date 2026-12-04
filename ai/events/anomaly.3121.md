# anomaly.3121

- **Type:** Event
- **ID:** `anomaly.3121`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.3121](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.3121)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `anomaly_events_4.txt`

## Trigger Conditions

The event can only fire if:

- The source exists
- **The source:**
  - **None of the following:**
    - **Has Relation Flag:**
      - Who: Root
      - Flag: Wrecker Relation
- **The source (3rd level):**
  - Fleet flag *"wrecker_base_flag"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Destroy country: yes

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_fleet_destroyed_perp`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
