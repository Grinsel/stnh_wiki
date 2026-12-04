# awareness.160

- **Type:** Event
- **ID:** `awareness.160`
- **Listed in:** [Events > awareness](https://www.stnewhorizons.org/ai/events/groups/awareness.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=awareness&selectedEvent=awareness.160](https://www.stnewhorizons.org/events.html?namespace=awareness&selectedEvent=awareness.160)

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

- **None of these:**
  - Country flag *"warpcapable_age"* is set
  - Country type is **Warp Capable**
- **The capital planet:**
  - Has Observation Outpost: **yes**
  - observation_outpost_owner exists

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - **Create Pre Ftl Awareness Increased Message:**
    - System: Root.Capital Scope.Solar System
    - COUNTRY: Root

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_awareness_level_increase`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
