# STH_nomads.1

- **Type:** Event
- **ID:** `STH_nomads.1`
- **Listed in:** [Events > STH_nomads](https://www.stnewhorizons.org/ai/events/groups/sth-nomads.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_nomads&selectedEvent=STH_nomads.1](https://www.stnewhorizons.org/events.html?namespace=STH_nomads&selectedEvent=STH_nomads.1)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_nomads` (faction: generic, category: misc, 2 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_nomads_events.txt`

## Trigger Conditions

The event can only fire if:

- Is Voth Great Journey Country: **yes**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- *Log: "VOTH WAYSTATION DEBUG: attempting to create Voth Great Journey waystation"*
- **If the following is true:**
  - Is Voth Great Journey Country: **yes**
- **Then do:**
  - Create Voth Great Journey Waystation In Capital System Debug Effect: **yes**
- **Otherwise:**
  - *Log: "VOTH WAYSTATION DEBUG: blocked - country is not Voth Great Journey"*

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
