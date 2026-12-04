# STH_naval_museum.2035

- **Type:** Event
- **ID:** `STH_naval_museum.2035`
- **Listed in:** [Events > STH_naval_museum](https://www.stnewhorizons.org/ai/events/groups/sth-naval-museum.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_naval_museum&selectedEvent=STH_naval_museum.2035](https://www.stnewhorizons.org/events.html?namespace=STH_naval_museum&selectedEvent=STH_naval_museum.2035)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_naval_museum` (faction: generic, category: misc, 115 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_naval_museum_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remember this as target *"ufp_message"*
- Set country flag *"drydock_fed_light_cruiser_parliament"*
- **If the following is true:**
  - Is player-controlled
- **Then do:**
  - **Create Message:**
    - Type: MESSAGE TYPE RETIRED SHIP FED
    - Localization: The Parliament class light cruiser has been marked for retirement. While Parliament class vessels have served the fleet well for many years over numerous refits, the cost of maintaining the class has become prohibitive as newer designs have entered production.
    - `days = 30`
    - **Target:** event_target:ufp_message
- **Give Technology:**
  - Tech: Dummy AI Tech
  - Message: **no**

## Flags set by this event

`drydock_fed_light_cruiser_parliament`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
