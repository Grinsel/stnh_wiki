# A Traditional Funeral

- **Type:** Event
- **ID:** `paragon.558`
- **Listed in:** [Events > paragon](https://www.stnewhorizons.org/ai/events/groups/paragon.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=paragon&selectedEvent=paragon.558](https://www.stnewhorizons.org/events.html?namespace=paragon&selectedEvent=paragon.558)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `paragon` (faction: generic, category: misc, 26 events)
- **Title:** A Traditional Funeral (text key `paragon.558.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_leader_funeral` ([image](https://www.stnewhorizons.org/pictures/leader_funeral.webp))
- **Source file:** `paragon_events.txt`

## Description

A deep sorrow has gripped the public as news regarding the passing of \[From.GetName\] spreads to the wider community. Countless mourners join the funeral procession on \[Root.Capital.GetName\] to follow the traditional funeral rites.

The body is meticulously cleansed and appropriately decorated. Before the deceased \[From.GetTitle\] is laid to rest, a moment of silence is observed throughout our systems as a mark of respect.

## Options (1)

1. This is our way.

## Option 1 of 1: This is our way.

Button text key: `paragon.558.a`

### Effects

- Apply modifier **"Reignited Traditions"** for 5 years

## After Effects

Executed after the player has picked an option (whichever it is):

- **The source:**
  - **Kill leader:**
    - Show Notification: **no**

## Triggered By (1)

Events that fire this event:

- [Death of a Great Leader](https://www.stnewhorizons.org/ai/events/paragon.550.md) (`paragon.550`) - via option 8 "Keep it traditional."

## Event Chain

Part of a chain of 17 events linked by triggering. Chain start: [`paragon.549`](https://www.stnewhorizons.org/ai/events/paragon.549.md); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`paragon.549`](https://www.stnewhorizons.org/ai/events/paragon.549.md)
- depth 1: [Death of a Great Leader](https://www.stnewhorizons.org/ai/events/paragon.550.md) (`paragon.550`)
- depth 2: [A Traditional Funeral](https://www.stnewhorizons.org/ai/events/paragon.558.md) (`paragon.558`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
