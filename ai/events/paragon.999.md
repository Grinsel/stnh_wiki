# paragon.999

- **Type:** Event
- **ID:** `paragon.999`
- **Listed in:** [Events > paragon](https://www.stnewhorizons.org/ai/events/groups/paragon.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=paragon&selectedEvent=paragon.999](https://www.stnewhorizons.org/events.html?namespace=paragon&selectedEvent=paragon.999)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `paragon` (faction: generic, category: misc, 26 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `paragon_events.txt`

## Trigger Conditions

The event can only fire if:

- **For any owned leader where:**
  - **Not:** Leader flag *"beholder"* is set
  - Has Base Skill: at least 3
  - Leader Years Of Service: at least 10

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned leader:**
  - **Where:**
    - **Not:** Leader flag *"beholder"* is set
    - Has Base Skill: at least 3
    - Leader Years Of Service: at least 10
  - **If the following is true:**
    - **The owner:**
      - Is a Gestalt Consciousness
  - **Then do:**
    - **Randomly choose one of:**
      - **10:**
        - **Leader Event:**
          - Id: Paragon.1045
      - **90:**
  - **Otherwise:**
    - **Randomly choose one of:**
      - **15:**
        - **Leader Event:**
          - Id: Paragon.1000
      - **5:**
        - **Leader Event:**
          - Id: Paragon.1005
      - **10:**
        - **Leader Event:**
          - Id: Paragon.1010
      - **10:**
        - **Leader Event:**
          - Id: Paragon.1015
      - **5:**
        - **Leader Event:**
          - Id: Paragon.1020
      - **5:**
        - **Leader Event:**
          - Id: Paragon.1025
      - **10:**
        - **Leader Event:**
          - Id: Paragon.1030
      - **10:**
        - **Leader Event:**
          - Id: Paragon.1035
      - **20:**
        - **Leader Event:**
          - Id: Paragon.1040
      - **10:**
        - **Leader Event:**
          - Id: Paragon.1050

## Triggered By (1)

Events that fire this event:

- [`paragon.998`](https://www.stnewhorizons.org/ai/events/paragon.998.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`paragon.998`](https://www.stnewhorizons.org/ai/events/paragon.998.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`paragon.998`](https://www.stnewhorizons.org/ai/events/paragon.998.md)
- depth 1: [`paragon.999`](https://www.stnewhorizons.org/ai/events/paragon.999.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
