# A Public Funeral

- **Type:** Event
- **ID:** `paragon.551`
- **Listed in:** [Events > paragon](https://www.stnewhorizons.org/ai/events/groups/paragon.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=paragon&selectedEvent=paragon.551](https://www.stnewhorizons.org/events.html?namespace=paragon&selectedEvent=paragon.551)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `paragon` (faction: generic, category: misc, 26 events)
- **Title:** A Public Funeral (text key `paragon.551.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_leader_funeral1` ([image](https://www.stnewhorizons.org/pictures/leader_funeral1.webp))
- **Source file:** `paragon_events.txt`

## Description

\[From.GetName\] has been laid to rest following a public procession. Every citizen of \[Root.GetName\] was invited to pay their respects.

The funeral is followed by a week-long festival, with no expenses spared. \[From.GetName\]'s translucent crystal casket is displayed at the \[Root.Capital.GetName\] memorial site, where the crowds line the streets hoping to catch a glimpse of the great leader in their final resting place.

## Options (1)

1. A fitting send-off.

## Option 1 of 1: A fitting send-off.

Button text key: `paragon.551.a`

### Effects

- Apply modifier **"Public Funeral"** for 5 years

## After Effects

Executed after the player has picked an option (whichever it is):

- **The source:**
  - **Kill leader:**
    - Show Notification: **no**

## Triggered By (1)

Events that fire this event:

- [Death of a Great Leader](https://www.stnewhorizons.org/ai/events/paragon.550.md) (`paragon.550`) - via option 2 "Let the masses mourn."

## Event Chain

Part of a chain of 17 events linked by triggering. Chain start: [`paragon.549`](https://www.stnewhorizons.org/ai/events/paragon.549.md); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`paragon.549`](https://www.stnewhorizons.org/ai/events/paragon.549.md)
- depth 1: [Death of a Great Leader](https://www.stnewhorizons.org/ai/events/paragon.550.md) (`paragon.550`)
- depth 2: [A Public Funeral](https://www.stnewhorizons.org/ai/events/paragon.551.md) (`paragon.551`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
