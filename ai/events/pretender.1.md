# \[From.GetRegnalName\] Dies Heirless

- **Type:** Event
- **ID:** `pretender.1`
- **Listed in:** [Events > pretender](https://www.stnewhorizons.org/ai/events/groups/pretender.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=pretender&selectedEvent=pretender.1](https://www.stnewhorizons.org/events.html?namespace=pretender&selectedEvent=pretender.1)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `pretender` (faction: generic, category: misc, 1 events)
- **Title:** none in the event data; the wiki's event list names it after the localisation key `pretender.1.name`
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `pretender_events.txt`

## Trigger Conditions

The event can only fire if:

- **The source:**
  - Is the same as The root scope -> The leader
- Is a normal country
- **Not:** heir exists
- Has authority type **Imperial**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Create a new leader:**
  - Class: Random Ruler
  - Species: Owner Species
  - Name:
  - **Traits:**
- Assign leader: last_created_leader

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
