# STH_klingon_houses.3061

- **Type:** Event
- **ID:** `STH_klingon_houses.3061`
- **Listed in:** [Events > STH_klingon_houses](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-houses.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_houses&selectedEvent=STH_klingon_houses.3061](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_houses&selectedEvent=STH_klingon_houses.3061)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_klingon_houses` (faction: klingon, category: misc, 88 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_klingon_houses.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - Country flag *"klingon_empire"* is set
  - Country flag *"sth_klingon_house_war_command_active"* is set
  - Is at peace
- **Then do:**
  - Sth Klingon Release Loyal House War Command: **yes**
- **If the following is true:**
  - The source exists
  - **The source:**
    - Country flag *"klingon_empire"* is set
    - Country flag *"sth_klingon_house_war_command_active"* is set
    - Is at peace
- **Then do:**
  - **The source:**
    - Sth Klingon Release Loyal House War Command: **yes**

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_war_ended`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
