# A Towering Figure

- **Type:** Event
- **ID:** `paragon.560`
- **Listed in:** [Events > paragon](https://www.stnewhorizons.org/ai/events/groups/paragon.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=paragon&selectedEvent=paragon.560](https://www.stnewhorizons.org/events.html?namespace=paragon&selectedEvent=paragon.560)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `paragon` (faction: generic, category: misc, 26 events)
- **Title:** A Towering Figure (text key `paragon.560.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_leader_funeral` ([image](https://www.stnewhorizons.org/pictures/leader_funeral.webp))
- **Source file:** `paragon_events.txt`

## Description

Artisans have been provided with the finest materials to fashion the likeness of \[From.GetName\], adding them to the long line of storied heroes of the \[Root.GetName\]. Their majestic visage is etched in stone and metal, acting as a reminder of what strong leaders can accomplish.

## Options (1)

1. Your strength will be remembered.

## Option 1 of 1: Your strength will be remembered.

Button text key: `paragon.560.a`

### Effects

- Apply modifier **"Towering Memorial"** for 10 years

## After Effects

Executed after the player has picked an option (whichever it is):

- **The source:**
  - **Kill leader:**
    - Show Notification: **no**

## Triggered By (1)

Events that fire this event:

- [Death of a Great Leader](https://www.stnewhorizons.org/ai/events/paragon.550.md) (`paragon.550`) - via option 10 "Erect an appropriate memorial."

## Event Chain

Part of a chain of 17 events linked by triggering. Chain start: [`paragon.549`](https://www.stnewhorizons.org/ai/events/paragon.549.md); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`paragon.549`](https://www.stnewhorizons.org/ai/events/paragon.549.md)
- depth 1: [Death of a Great Leader](https://www.stnewhorizons.org/ai/events/paragon.550.md) (`paragon.550`)
- depth 2: [A Towering Figure](https://www.stnewhorizons.org/ai/events/paragon.560.md) (`paragon.560`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
