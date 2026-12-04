# fircon.11

- **Type:** Event
- **ID:** `fircon.11`
- **Listed in:** [Events > fircon](https://www.stnewhorizons.org/ai/events/groups/fircon.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=fircon&selectedEvent=fircon.11](https://www.stnewhorizons.org/events.html?namespace=fircon&selectedEvent=fircon.11)

## Properties

- **Event type:** Situation (`situation_event`)
- **Namespace:** `fircon` (faction: generic, category: misc, 18 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `first_contact_dlc_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - Set country flag *"pending_insight_tech"*
  - **Create Message:**
    - Type: MESSAGE TYPE PENDING INSIGHT TECH
    - Localization: We have gathered enough information to create a new Insight Technology to explore further. The next time we have an observation event that would advance our Insight, we will gain a new Research Option.
    - `days = 30`

## After Effects

Executed after the player has picked an option (whichever it is):

- Destroy Situation: This

## Flags set by this event

`pending_insight_tech`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
