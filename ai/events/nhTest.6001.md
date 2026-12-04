# nhTest.6001

- **Type:** Event
- **ID:** `nhTest.6001`
- **Listed in:** [Events > nhTest](https://www.stnewhorizons.org/ai/events/groups/nhtest.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=nhTest&selectedEvent=nhTest.6001](https://www.stnewhorizons.org/events.html?namespace=nhTest&selectedEvent=nhTest.6001)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `nhTest` (faction: generic, category: misc, 28 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_test_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Randomly choose one of:**
  - **10:**
    - *Log: "Random List Test Result 1"*
  - **10:**
    - *Log: "Random List Test Result 2"*
  - **10:**
    - *Log: "Random List Test Result 3"*
  - **10:**
    - *Log: "Random List Test Result 4"*
  - **10:**
    - *Log: "Random List Test Result 5"*
  - **10:**
    - *Log: "Random List Test Result 6"*
  - **10:**
    - *Log: "Random List Test Result 7"*
  - **10:**
    - *Log: "Random List Test Result 8"*
  - **10:**
    - *Log: "Random List Test Result 9"*
  - **10:**
    - *Log: "Random List Test Result 10"*

## Triggered By (1)

Events that fire this event:

- [Random List Test](https://www.stnewhorizons.org/ai/events/nhTest.6000.md) (`nhTest.6000`) - via option 1 "Go"

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [Random List Test](https://www.stnewhorizons.org/ai/events/nhTest.6000.md) (`nhTest.6000`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Random List Test](https://www.stnewhorizons.org/ai/events/nhTest.6000.md) (`nhTest.6000`)
- depth 1: [`nhTest.6001`](https://www.stnewhorizons.org/ai/events/nhTest.6001.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
