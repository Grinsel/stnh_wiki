# From Matter to Matter

- **Type:** Event
- **ID:** `paragon.554`
- **Listed in:** [Events > paragon](https://www.stnewhorizons.org/ai/events/groups/paragon.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=paragon&selectedEvent=paragon.554](https://www.stnewhorizons.org/events.html?namespace=paragon&selectedEvent=paragon.554)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `paragon` (faction: generic, category: misc, 26 events)
- **Title:** From Matter to Matter (text key `paragon.554.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_leader_funeral` ([image](https://www.stnewhorizons.org/pictures/leader_funeral.webp))
- **Source file:** `paragon_events.txt`

## Description

After a brief commemoration, the \[From.GetTitle\]'s body has been donated to science to contribute towards essential medical research and education.

What is left from these procedures will in the end be water cremated and turned into a mineral-rich fertilizer, ensuring no part of the body goes to waste.

## Options (1)

1. Such is the cycle of life.

## Option 1 of 1: Such is the cycle of life.

Button text key: `paragon.554.a`

### Effects

- Apply modifier **"Pragmatic Approach"** for 5 years

## After Effects

Executed after the player has picked an option (whichever it is):

- **The source:**
  - **Kill leader:**
    - Show Notification: **no**

## Triggered By (1)

Events that fire this event:

- [Death of a Great Leader](https://www.stnewhorizons.org/ai/events/paragon.550.md) (`paragon.550`) - via option 4 "Donate the body to science."

## Event Chain

Part of a chain of 17 events linked by triggering. Chain start: [`paragon.549`](https://www.stnewhorizons.org/ai/events/paragon.549.md); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`paragon.549`](https://www.stnewhorizons.org/ai/events/paragon.549.md)
- depth 1: [Death of a Great Leader](https://www.stnewhorizons.org/ai/events/paragon.550.md) (`paragon.550`)
- depth 2: [From Matter to Matter](https://www.stnewhorizons.org/ai/events/paragon.554.md) (`paragon.554`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
