# A Private Funeral

- **Type:** Event
- **ID:** `paragon.552`
- **Listed in:** [Events > paragon](https://www.stnewhorizons.org/ai/events/groups/paragon.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=paragon&selectedEvent=paragon.552](https://www.stnewhorizons.org/events.html?namespace=paragon&selectedEvent=paragon.552)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `paragon` (faction: generic, category: misc, 26 events)
- **Title:** A Private Funeral (text key `paragon.552.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_leader_funeral2` ([image](https://www.stnewhorizons.org/pictures/leader_funeral2.webp))
- **Source file:** `paragon_events.txt`

## Description

\[From.GetName\] is laid to rest in a private ceremony with their closest family members and colleagues. Their contribution to the \[Root.GetName\] was an important one, but now is not the time for exorbitant expenditure.

## Options (1)

1. An appropriate farewell.

## Option 1 of 1: An appropriate farewell.

Button text key: `paragon.552.a`

### Effects

- Apply modifier **"Private Funeral"** for 5 years

## After Effects

Executed after the player has picked an option (whichever it is):

- **The source:**
  - **Kill leader:**
    - Show Notification: **no**

## Triggered By (1)

Events that fire this event:

- [Death of a Great Leader](https://www.stnewhorizons.org/ai/events/paragon.550.md) (`paragon.550`) - via option 1 "A private procession will suffice."

## Event Chain

Part of a chain of 17 events linked by triggering. Chain start: [`paragon.549`](https://www.stnewhorizons.org/ai/events/paragon.549.md); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`paragon.549`](https://www.stnewhorizons.org/ai/events/paragon.549.md)
- depth 1: [Death of a Great Leader](https://www.stnewhorizons.org/ai/events/paragon.550.md) (`paragon.550`)
- depth 2: [A Private Funeral](https://www.stnewhorizons.org/ai/events/paragon.552.md) (`paragon.552`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
