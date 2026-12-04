# Silent Voyage

- **Type:** Event
- **ID:** `paragon.559`
- **Listed in:** [Events > paragon](https://www.stnewhorizons.org/ai/events/groups/paragon.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=paragon&selectedEvent=paragon.559](https://www.stnewhorizons.org/events.html?namespace=paragon&selectedEvent=paragon.559)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `paragon` (faction: generic, category: misc, 26 events)
- **Title:** Silent Voyage (text key `paragon.559.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_leader_funeral` ([image](https://www.stnewhorizons.org/pictures/leader_funeral.webp))
- **Source file:** `paragon_events.txt`

## Description

The remarkable deeds of \[From.GetName\] have warranted \[From.GetHimHer\] one last voyage through space.

A capsule containing the \[From.GetTitle\]'s remains is ceremonially launched into the void alongside poems, charts, recordings, and other memorabilia brought by various dignitaries. One day the \[From.GetTitle\]'s vessel may find a new home out there, completing \[From.GetHisHer\] final mission.

## Options (1)

1. Go now, to the stars.

## Option 1 of 1: Go now, to the stars.

Button text key: `paragon.559.a`

### Effects

- Apply modifier **"To the Stars"** for 5 years

## After Effects

Executed after the player has picked an option (whichever it is):

- **The source:**
  - **Kill leader:**
    - Show Notification: **no**

## Triggered By (1)

Events that fire this event:

- [Death of a Great Leader](https://www.stnewhorizons.org/ai/events/paragon.550.md) (`paragon.550`) - via option 9 "Launch the deceased into space."

## Event Chain

Part of a chain of 17 events linked by triggering. Chain start: [`paragon.549`](https://www.stnewhorizons.org/ai/events/paragon.549.md); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`paragon.549`](https://www.stnewhorizons.org/ai/events/paragon.549.md)
- depth 1: [Death of a Great Leader](https://www.stnewhorizons.org/ai/events/paragon.550.md) (`paragon.550`)
- depth 2: [Silent Voyage](https://www.stnewhorizons.org/ai/events/paragon.559.md) (`paragon.559`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
