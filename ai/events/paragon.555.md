# A Somber Departure

- **Type:** Event
- **ID:** `paragon.555`
- **Listed in:** [Events > paragon](https://www.stnewhorizons.org/ai/events/groups/paragon.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=paragon&selectedEvent=paragon.555](https://www.stnewhorizons.org/events.html?namespace=paragon&selectedEvent=paragon.555)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `paragon` (faction: generic, category: misc, 26 events)
- **Title:** A Somber Departure (text key `paragon.555.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_leader_funeral` ([image](https://www.stnewhorizons.org/pictures/leader_funeral.webp))
- **Source file:** `paragon_events.txt`

## Description

The people gathered in their masses to celebrate the life and career of \[From.GetName\]. Huge processions filled the streets, and hymns were sung long into the night. \[From.GetHeSheCap\] is now waiting for us on the other side of the veil.

Popular excerpts from \[From.GetHisHer\] sermons are now reverberating across the empire, reminding us of our common goal.

## Options (1)

1. Until we meet again.

## Option 1 of 1: Until we meet again.

Button text key: `paragon.555.a`

### Effects

- Apply modifier **"Harmonious Passing"** for 5 years

## After Effects

Executed after the player has picked an option (whichever it is):

- **The source:**
  - **Kill leader:**
    - Show Notification: **no**

## Triggered By (1)

Events that fire this event:

- [Death of a Great Leader](https://www.stnewhorizons.org/ai/events/paragon.550.md) (`paragon.550`) - via option 5 "Chant for \[From.GetHisHer\] soul."

## Event Chain

Part of a chain of 17 events linked by triggering. Chain start: [`paragon.549`](https://www.stnewhorizons.org/ai/events/paragon.549.md); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`paragon.549`](https://www.stnewhorizons.org/ai/events/paragon.549.md)
- depth 1: [Death of a Great Leader](https://www.stnewhorizons.org/ai/events/paragon.550.md) (`paragon.550`)
- depth 2: [A Somber Departure](https://www.stnewhorizons.org/ai/events/paragon.555.md) (`paragon.555`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
