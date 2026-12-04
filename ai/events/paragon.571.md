# The \[root.GetGestaltEntityName\] Endures

- **Type:** Event
- **ID:** `paragon.571`
- **Listed in:** [Events > paragon](https://www.stnewhorizons.org/ai/events/groups/paragon.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=paragon&selectedEvent=paragon.571](https://www.stnewhorizons.org/events.html?namespace=paragon&selectedEvent=paragon.571)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `paragon` (faction: generic, category: misc, 26 events)
- **Title:** The \[root.GetGestaltEntityName\] Endures (text key `paragon.571.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_hive_mind` ([image](https://www.stnewhorizons.org/pictures/hive_mind.webp))
- **Source file:** `paragon_events.txt`

## Description

The mind of \[From.GetTitle\] \[From.GetName\] was removed from the collective at the age of \[From.GetAge\]. We are the \[Root.GetName\]. We will endure.

## Options (1)

1. We will endure.

## Option 1 of 1: We will endure.

Button text key: `paragon.571.a`

### Shows if

The option is only shown if:

- Has authority type **Hive Mind**

### Effects

- Apply modifier **"The Hive Endures"** for 5 years

## After Effects

Executed after the player has picked an option (whichever it is):

- **The source:**
  - **Kill leader:**
    - Show Notification: **no**

## Triggered By (1)

Events that fire this event:

- [`paragon.549`](https://www.stnewhorizons.org/ai/events/paragon.549.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 17 events linked by triggering. Chain start: [`paragon.549`](https://www.stnewhorizons.org/ai/events/paragon.549.md); this event is at depth 1.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`paragon.549`](https://www.stnewhorizons.org/ai/events/paragon.549.md)
- depth 1: [The \[root.GetGestaltEntityName\] Endures](https://www.stnewhorizons.org/ai/events/paragon.571.md) (`paragon.571`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
