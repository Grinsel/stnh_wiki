# STH_andromeda.1300

- **Type:** Event
- **ID:** `STH_andromeda.1300`
- **Listed in:** [Events > STH_andromeda](https://www.stnewhorizons.org/ai/events/groups/sth-andromeda.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_andromeda&selectedEvent=STH_andromeda.1300](https://www.stnewhorizons.org/events.html?namespace=STH_andromeda&selectedEvent=STH_andromeda.1300)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_andromeda` (faction: generic, category: misc, 56 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_andromedan_events.txt`

## Trigger Conditions

The event can only fire if:

- **The owner:**
  - **Count Starbase Sizes:**
    - Starbase Size: Void Lair
    - Count: at most 99
  - **Count Starbase Sizes:**
    - Starbase Size: Invader Starbase
    - Count: fewer than 10

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - **The owner:**
    - **Count Starbase Sizes:**
      - Starbase Size: Void Lair
      - Count: at least 90
- **Then do:**
  - Trigger event [STH_andromeda.1301](https://www.stnewhorizons.org/ai/events/STH_andromeda.1301.md) after 1 days
- **Otherwise, if:**
  - **The owner:**
    - **Count Starbase Sizes:**
      - Starbase Size: Void Lair
      - Count: at least 80
    - **Count Starbase Sizes:**
      - Starbase Size: Invader Starbase
      - Count: fewer than 9
- **Then do:**
  - Trigger event [STH_andromeda.1301](https://www.stnewhorizons.org/ai/events/STH_andromeda.1301.md) after 1 days
- **Otherwise, if:**
  - **The owner:**
    - **Count Starbase Sizes:**
      - Starbase Size: Void Lair
      - Count: at least 70
    - **Count Starbase Sizes:**
      - Starbase Size: Invader Starbase
      - Count: fewer than 8
- **Then do:**
  - Trigger event [STH_andromeda.1301](https://www.stnewhorizons.org/ai/events/STH_andromeda.1301.md) after 1 days
- **Otherwise, if:**
  - **The owner:**
    - **Count Starbase Sizes:**
      - Starbase Size: Void Lair
      - Count: at least 60
    - **Count Starbase Sizes:**
      - Starbase Size: Invader Starbase
      - Count: fewer than 7
- **Then do:**
  - Trigger event [STH_andromeda.1301](https://www.stnewhorizons.org/ai/events/STH_andromeda.1301.md) after 1 days
- **Otherwise, if:**
  - **The owner:**
    - **Count Starbase Sizes:**
      - Starbase Size: Void Lair
      - Count: at least 50
    - **Count Starbase Sizes:**
      - Starbase Size: Invader Starbase
      - Count: fewer than 6
- **Then do:**
  - Trigger event [STH_andromeda.1301](https://www.stnewhorizons.org/ai/events/STH_andromeda.1301.md) after 1 days
- **Otherwise, if:**
  - **The owner:**
    - **Count Starbase Sizes:**
      - Starbase Size: Void Lair
      - Count: at least 40
    - **Count Starbase Sizes:**
      - Starbase Size: Invader Starbase
      - Count: fewer than 5
- **Then do:**
  - Trigger event [STH_andromeda.1301](https://www.stnewhorizons.org/ai/events/STH_andromeda.1301.md) after 1 days
- **Otherwise, if:**
  - **The owner:**
    - **Count Starbase Sizes:**
      - Starbase Size: Void Lair
      - Count: at least 30
    - **Count Starbase Sizes:**
      - Starbase Size: Invader Starbase
      - Count: fewer than 4
- **Then do:**
  - Trigger event [STH_andromeda.1301](https://www.stnewhorizons.org/ai/events/STH_andromeda.1301.md) after 1 days
- **Otherwise, if:**
  - **The owner:**
    - **Count Starbase Sizes:**
      - Starbase Size: Void Lair
      - Count: at least 20
    - **Count Starbase Sizes:**
      - Starbase Size: Invader Starbase
      - Count: fewer than 3
- **Then do:**
  - Trigger event [STH_andromeda.1301](https://www.stnewhorizons.org/ai/events/STH_andromeda.1301.md) after 1 days
- **Otherwise, if:**
  - **The owner:**
    - **Count Starbase Sizes:**
      - Starbase Size: Void Lair
      - Count: at least 10
    - **Count Starbase Sizes:**
      - Starbase Size: Invader Starbase
      - Count: fewer than 2
- **Then do:**
  - Trigger event [STH_andromeda.1301](https://www.stnewhorizons.org/ai/events/STH_andromeda.1301.md) after 1 days

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_building_starbase_exd_0`

## Triggers (1)

Events this event fires:

- [`STH_andromeda.1301`](https://www.stnewhorizons.org/ai/events/STH_andromeda.1301.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 35 events linked by triggering. Chain start: [Attackers Flee](https://www.stnewhorizons.org/ai/events/STH_andromeda.2.md) (`STH_andromeda.2`); this event is at depth 6.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Attackers Flee](https://www.stnewhorizons.org/ai/events/STH_andromeda.2.md) (`STH_andromeda.2`)
- depth 1: [\[andromeda_pre_planet_2.GetName\] destroyed by attackers](https://www.stnewhorizons.org/ai/events/STH_andromeda.4.md) (`STH_andromeda.4`)
- depth 2: [Incoming hail from Starfleet?](https://www.stnewhorizons.org/ai/events/STH_andromeda.8.md) (`STH_andromeda.8`)
- depth 3: [The Invasion Begins](https://www.stnewhorizons.org/ai/events/STH_andromeda.11.md) (`STH_andromeda.11`)
- depth 4: [`STH_andromeda.1280`](https://www.stnewhorizons.org/ai/events/STH_andromeda.1280.md)
- depth 5: [`STH_andromeda.1301`](https://www.stnewhorizons.org/ai/events/STH_andromeda.1301.md)
- depth 6: [`STH_andromeda.1300`](https://www.stnewhorizons.org/ai/events/STH_andromeda.1300.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
