# Random List Test

- **Type:** Event
- **ID:** `nhTest.6000`
- **Listed in:** [Events > nhTest](https://www.stnewhorizons.org/ai/events/groups/nhtest.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=nhTest&selectedEvent=nhTest.6000](https://www.stnewhorizons.org/events.html?namespace=nhTest&selectedEvent=nhTest.6000)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `nhTest` (faction: generic, category: misc, 28 events)
- **Title:** Random List Test (text key `nhTest.6000.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_smugglers_in_bar` ([image](https://www.stnewhorizons.org/pictures/smugglers_in_bar.webp))
- **Source file:** `STH_test_events.txt`

## Description

Click to send random list test data to the log

## Options (1)

1. Go

## Option 1 of 1: Go

Button text key: `Go`

### Effects

- **Repeat while:**
  - `count = 10`
  - Trigger event [nhTest.6001](https://www.stnewhorizons.org/ai/events/nhTest.6001.md)

### Triggers events

- [`nhTest.6001`](https://www.stnewhorizons.org/ai/events/nhTest.6001.md)

## Triggers (1)

Events this event fires:

- [`nhTest.6001`](https://www.stnewhorizons.org/ai/events/nhTest.6001.md) - from option 1

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [Random List Test](https://www.stnewhorizons.org/ai/events/nhTest.6000.md) (`nhTest.6000`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Random List Test](https://www.stnewhorizons.org/ai/events/nhTest.6000.md) (`nhTest.6000`) <- **this event**
- depth 1: [`nhTest.6001`](https://www.stnewhorizons.org/ai/events/nhTest.6001.md)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
