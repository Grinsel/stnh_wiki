# Landmark

- **Type:** Event
- **ID:** `paragon.562`
- **Listed in:** [Events > paragon](https://www.stnewhorizons.org/ai/events/groups/paragon.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=paragon&selectedEvent=paragon.562](https://www.stnewhorizons.org/events.html?namespace=paragon&selectedEvent=paragon.562)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `paragon` (faction: generic, category: misc, 26 events)
- **Title:** Landmark (text key `paragon.562.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_metropolis` ([image](https://www.stnewhorizons.org/pictures/metropolis.webp))
- **Source file:** `paragon_events.txt`

## Description

News of the leader's passing is met with a sharp, but brief downturn in share value at the galactic stock markets.

In addition to sponsoring the lavish funeral, \[Root.GetName\] rebrands one of its taller skyscrapers as the \[From.GetName\] Building to ensure that the late \[From.GetTitle\]'s name is preserved in the annals of the corporate history. An artistically interpreted portrait is also hung on every boardroom wall to commemorate their outstanding contributions to the empire.

## Options (1)

1. Cut the ribbon.

## Option 1 of 1: Cut the ribbon.

Button text key: `paragon.562.a`

### Effects

- Apply modifier **"Landmark Building"** for 5 years

## After Effects

Executed after the player has picked an option (whichever it is):

- **The source:**
  - **Kill leader:**
    - Show Notification: **no**

## Triggered By (1)

Events that fire this event:

- [Death of a Great Leader](https://www.stnewhorizons.org/ai/events/paragon.550.md) (`paragon.550`) - via option 12 "Name a landmark in \[From.GetHisHer\] honor."

## Event Chain

Part of a chain of 17 events linked by triggering. Chain start: [`paragon.549`](https://www.stnewhorizons.org/ai/events/paragon.549.md); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`paragon.549`](https://www.stnewhorizons.org/ai/events/paragon.549.md)
- depth 1: [Death of a Great Leader](https://www.stnewhorizons.org/ai/events/paragon.550.md) (`paragon.550`)
- depth 2: [Landmark](https://www.stnewhorizons.org/ai/events/paragon.562.md) (`paragon.562`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
