# STH_traditions.53

- **Type:** Event
- **ID:** `STH_traditions.53`
- **Listed in:** [Events > STH_traditions](https://www.stnewhorizons.org/ai/events/groups/sth-traditions.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_traditions&selectedEvent=STH_traditions.53](https://www.stnewhorizons.org/events.html?namespace=STH_traditions&selectedEvent=STH_traditions.53)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_traditions` (faction: generic, category: misc, 22 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_tradition_events.txt`

## Trigger Conditions

The event can only fire if:

- Country flag *"ferengi_alliance"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Randomly choose one of:**
  - **10:**
    - **Modifier:**
      - `factor = 10`
      - Country flag *"bribe_country_high"* is set
    - **Modifier:**
      - `factor = 2`
      - Country flag *"bribe_country_med"* is set
    - **Modifier:**
      - `factor = 0.1`
      - Country flag *"bribe_country_low"* is set
    - **Modifier:**
      - `factor = 2`
      - **For any owned leader where:**
        - Has Total Skill: more than 4
        - Leader flag *"bribe_leader_choosen"* is set
    - Trigger event [STH_traditions.54](https://www.stnewhorizons.org/ai/events/STH_traditions.54.md) after 5 days
  - **10:**
    - **Modifier:**
      - `factor = 0.5`
      - Country flag *"bribe_country_high"* is set
    - **Modifier:**
      - `factor = 2`
      - Country flag *"bribe_country_med"* is set
    - **Modifier:**
      - `factor = 10`
      - Country flag *"bribe_country_low"* is set
    - **Modifier:**
      - `factor = 2`
      - **For any owned leader where:**
        - Has Total Skill: fewer than 4
        - Leader flag *"bribe_leader_choosen"* is set
    - Trigger event [STH_traditions.55](https://www.stnewhorizons.org/ai/events/STH_traditions.55.md) after 5 days

## Triggered By (1)

Events that fire this event:

- [Every Man Has His Price](https://www.stnewhorizons.org/ai/events/STH_traditions.52.md) (`STH_traditions.52`) - via option 1 "Prepare a small bribe.", option 2 "Prepare a medium bribe.", option 3 "Prepare a large bribe."

## Triggers (2)

Events this event fires:

- [Bribe Successful](https://www.stnewhorizons.org/ai/events/STH_traditions.54.md) (`STH_traditions.54`) - from the event's own effects (not a specific option)
- [Bribe Failed](https://www.stnewhorizons.org/ai/events/STH_traditions.55.md) (`STH_traditions.55`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 6 events linked by triggering. Chain start: [Every Man Has His Price](https://www.stnewhorizons.org/ai/events/STH_traditions.50.md) (`STH_traditions.50`); this event is at depth 3.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Every Man Has His Price](https://www.stnewhorizons.org/ai/events/STH_traditions.50.md) (`STH_traditions.50`)
- depth 1: [Every Man Has His Price](https://www.stnewhorizons.org/ai/events/STH_traditions.51.md) (`STH_traditions.51`)
- depth 2: [Every Man Has His Price](https://www.stnewhorizons.org/ai/events/STH_traditions.52.md) (`STH_traditions.52`)
- depth 3: [`STH_traditions.53`](https://www.stnewhorizons.org/ai/events/STH_traditions.53.md) <- **this event**
- depth 4: [Bribe Successful](https://www.stnewhorizons.org/ai/events/STH_traditions.54.md) (`STH_traditions.54`)
- depth 4: [Bribe Failed](https://www.stnewhorizons.org/ai/events/STH_traditions.55.md) (`STH_traditions.55`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
