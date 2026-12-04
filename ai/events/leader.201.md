# leader.201

- **Type:** Event
- **ID:** `leader.201`
- **Listed in:** [Events > leader](https://www.stnewhorizons.org/ai/events/groups/leader.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=leader&selectedEvent=leader.201](https://www.stnewhorizons.org/events.html?namespace=leader&selectedEvent=leader.201)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `leader` (faction: generic, category: misc, 20 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `leader_events_2.txt`

## Trigger Conditions

The event can only fire if:

- Country type is **Fail text**
- Has authority type **Imperial**
- ruler exists

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Ruler:**
  - **If the following is true:**
    - **Not:** Has trait **\[triggered_imperial_name\]**
  - **Then do:**
    - Gain trait: **\[triggered_imperial_name\]**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
