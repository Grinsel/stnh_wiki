# nhTest.2001

- **Type:** Event
- **ID:** `nhTest.2001`
- **Listed in:** [Events > nhTest](https://www.stnewhorizons.org/ai/events/groups/nhtest.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=nhTest&selectedEvent=nhTest.2001](https://www.stnewhorizons.org/events.html?namespace=nhTest&selectedEvent=nhTest.2001)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `nhTest` (faction: generic, category: misc, 28 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_test_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"hate_me"*
- **Pick a random country:**
  - **Where:**
    - Is a normal country
  - Apply modifier **"Rebel Borg Supply Cache"** for -1 days

## Flags set by this event

`hate_me`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
