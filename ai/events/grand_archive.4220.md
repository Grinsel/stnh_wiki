# grand_archive.4220

- **Type:** Event
- **ID:** `grand_archive.4220`
- **Listed in:** [Events > grand_archive](https://www.stnewhorizons.org/ai/events/groups/grand-archive.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=grand_archive&selectedEvent=grand_archive.4220](https://www.stnewhorizons.org/events.html?namespace=grand_archive&selectedEvent=grand_archive.4220)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `grand_archive` (faction: generic, category: misc, 13 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `grand_archive_events.txt`

## Trigger Conditions

The event can only fire if:

- Has adopted tradition **Flawless Display**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Give Flawless Display Modifier For Category:**
  - Category: Xeno Geology
- **Give Flawless Display Modifier For Category:**
  - Category: Aesthetic Wonder
- **Give Flawless Display Modifier For Category:**
  - Category: Historical Item

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_exhibit_unlocked`
- `on_specimen_acquired`
- `on_specimen_sold`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
