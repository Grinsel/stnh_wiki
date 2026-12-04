# An Awaited Death

- **Type:** Event
- **ID:** `paragon.553`
- **Listed in:** [Events > paragon](https://www.stnewhorizons.org/ai/events/groups/paragon.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=paragon&selectedEvent=paragon.553](https://www.stnewhorizons.org/events.html?namespace=paragon&selectedEvent=paragon.553)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `paragon` (faction: generic, category: misc, 26 events)
- **Title:** An Awaited Death (text key `paragon.553.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_leader_funeral` ([image](https://www.stnewhorizons.org/pictures/leader_funeral.webp))
- **Source file:** `paragon_events.txt`

## Description

The discreet disposal of our \[From.GetTitle\], \[From.GetName\], has been promptly noted by the press. While others express concern, many sources adamantly point out the leader's shortcomings. The general sentiment is relief that we can now replace this leader with a more fitting successor.

## Options (1)

1. It is time to move on.

## Option 1 of 1: It is time to move on.

Button text key: `paragon.553.a`

### Effects

- Apply modifier **"Good Tidings"** for 5 years

## After Effects

Executed after the player has picked an option (whichever it is):

- **The source:**
  - **Kill leader:**
    - Show Notification: **no**

## Triggered By (1)

Events that fire this event:

- [Death of a Great Leader](https://www.stnewhorizons.org/ai/events/paragon.550.md) (`paragon.550`) - via option 3 "\[From.GetHeSheCap\] did nothing to deserve such honors."

## Event Chain

Part of a chain of 17 events linked by triggering. Chain start: [`paragon.549`](https://www.stnewhorizons.org/ai/events/paragon.549.md); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`paragon.549`](https://www.stnewhorizons.org/ai/events/paragon.549.md)
- depth 1: [Death of a Great Leader](https://www.stnewhorizons.org/ai/events/paragon.550.md) (`paragon.550`)
- depth 2: [An Awaited Death](https://www.stnewhorizons.org/ai/events/paragon.553.md) (`paragon.553`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
