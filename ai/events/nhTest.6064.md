# nhTest.6064

- **Type:** Event
- **ID:** `nhTest.6064`
- **Listed in:** [Events > nhTest](https://www.stnewhorizons.org/ai/events/groups/nhtest.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=nhTest&selectedEvent=nhTest.6064](https://www.stnewhorizons.org/events.html?namespace=nhTest&selectedEvent=nhTest.6064)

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

- **Pick a random country:**
  - **If the following is true:**
    - +6 Is Difficulty
    - Global flag *"stnh_challenge_mode_on"* is set
  - **Then do:**
    - *Log: "Game difficulty is Grand Admiral + Challenge Mode"*
  - **If the following is true:**
    - **All of:**
      - +6 Is Difficulty
      - **Not:** Global flag *"stnh_challenge_mode_on"* is set
  - **Then do:**
    - *Log: "Game difficulty is Grand Admiral"*
  - **If the following is true:**
    - +5 Is Difficulty
  - **Then do:**
    - *Log: "Game difficulty is Admiral"*
  - **If the following is true:**
    - +4 Is Difficulty
  - **Then do:**
    - *Log: "Game difficulty is Commodore"*
  - **If the following is true:**
    - +3 Is Difficulty
  - **Then do:**
    - *Log: "Game difficulty is Captain"*
  - **If the following is true:**
    - +2 Is Difficulty
  - **Then do:**
    - *Log: "Game difficulty is Ensign"*
  - **If the following is true:**
    - +1 Is Difficulty
  - **Then do:**
    - *Log: "Game difficulty is Cadet"*
  - **If the following is true:**
    - +0 Is Difficulty
  - **Then do:**
    - *Log: "Game difficulty is Civilian"*

## Triggered By (2)

Events that fire this event:

- [`nhTest.6075`](https://www.stnewhorizons.org/ai/events/nhTest.6075.md) - via its own effects (not a specific option)
- [`nhTest.6080`](https://www.stnewhorizons.org/ai/events/nhTest.6080.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [`nhTest.6075`](https://www.stnewhorizons.org/ai/events/nhTest.6075.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`nhTest.6075`](https://www.stnewhorizons.org/ai/events/nhTest.6075.md)
- depth 1: [`nhTest.6061`](https://www.stnewhorizons.org/ai/events/nhTest.6061.md)
- depth 1: [`nhTest.6062`](https://www.stnewhorizons.org/ai/events/nhTest.6062.md)
- depth 1: [`nhTest.6063`](https://www.stnewhorizons.org/ai/events/nhTest.6063.md)
- depth 1: [`nhTest.6064`](https://www.stnewhorizons.org/ai/events/nhTest.6064.md) <- **this event**
- depth 1: [`nhTest.6065`](https://www.stnewhorizons.org/ai/events/nhTest.6065.md)
- depth 2: [`nhTest.6080`](https://www.stnewhorizons.org/ai/events/nhTest.6080.md)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
