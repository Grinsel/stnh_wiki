# ... Far as the human eye could see

- **Type:** Event
- **ID:** `STH_caretaker.4`
- **Listed in:** [Events > STH_caretaker](https://www.stnewhorizons.org/ai/events/groups/sth-caretaker.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_caretaker&selectedEvent=STH_caretaker.4](https://www.stnewhorizons.org/events.html?namespace=STH_caretaker&selectedEvent=STH_caretaker.4)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_caretaker` (faction: generic, category: misc, 137 events)
- **Title:** ... Far as the human eye could see (text key `STH_caretaker.4.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:caretaker_start_location`
- **Picture:** `GFX_evt_exploding_ship` ([image](https://www.stnewhorizons.org/pictures/exploding_ship.webp))
- **Source file:** `STH_caretaker_events.txt`

## Description

Despite all the preparation, conditions inside the nebula are proving far more dangerous than anticipated. Ion Storms rock the shields and the containment fields struggle to keep the ship intact. Just as all seems lost the science officer reports a massive inbound displacement wave.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Randomly choose one of:**
  - **50:**
    - Set country flag *"VOY_Health_bad"*
  - **40:**
    - Set country flag *"VOY_Health_good"*

## Options (3)

1. Prepare for impact!
2. Prepare for impact!
3. Prepare for impact!

## Option 1 of 3: Prepare for impact!

Button text key: `STH_caretaker.4.a`

### Shows if

The option is only shown if:

- Country flag *"united_federation_of_planets"* is set

### Effects

- Trigger event [STH_caretaker.10](https://www.stnewhorizons.org/ai/events/STH_caretaker.10.md) after 1 days
- ***Behind the scenes:***
  - **The owner:**
    - **Pick a random owned fleet:**
      - **Where:**
        - Fleet flag *"voyager"* is set
      - **The fleet:**
        - **If the following is true:**
          - The leader exists
        - **Then do:**
          - **The leader:**
            - Unassign leader
            - Unassign leader
            - Exile leader as: voyager_ship_leader
        - Delete Fleet: This
    - **Start Situation:**
      - Type: The journey of the lost Voyager
      - **Target:** root.capital_scope

### Triggers events

- [Welcome to the Delta Quadrant](https://www.stnewhorizons.org/ai/events/STH_caretaker.10.md) (`STH_caretaker.10`)

## Option 2 of 3: Prepare for impact!

Button text key: `STH_caretaker.4.a`

### Shows if

The option is only shown if:

- Country flag *"romulan_star_empire"* is set

### Effects

- Trigger event [STH_caretaker.10](https://www.stnewhorizons.org/ai/events/STH_caretaker.10.md) after 1 days
- ***Behind the scenes:***
  - **The owner:**
    - **Pick a random owned fleet:**
      - **Where:**
        - Fleet flag *"havra"* is set
      - **The fleet:**
        - **If the following is true:**
          - The leader exists
        - **Then do:**
          - **The leader:**
            - Unassign leader
            - Unassign leader
            - Exile leader as: voyager_ship_leader
        - Delete Fleet: This

### Triggers events

- [Welcome to the Delta Quadrant](https://www.stnewhorizons.org/ai/events/STH_caretaker.10.md) (`STH_caretaker.10`)

## Option 3 of 3: Prepare for impact!

Button text key: `STH_caretaker.4.a`

### Shows if

The option is only shown if:

- Country flag *"cardassian_union"* is set

### Effects

- Trigger event [STH_caretaker.10](https://www.stnewhorizons.org/ai/events/STH_caretaker.10.md) after 1 days
- ***Behind the scenes:***
  - **The owner:**
    - **Pick a random owned fleet:**
      - **Where:**
        - Fleet flag *"vetar"* is set
      - **The fleet:**
        - **If the following is true:**
          - The leader exists
        - **Then do:**
          - **The leader:**
            - Unassign leader
            - Unassign leader
            - Exile leader as: voyager_ship_leader
        - Delete Fleet: This

### Triggers events

- [Welcome to the Delta Quadrant](https://www.stnewhorizons.org/ai/events/STH_caretaker.10.md) (`STH_caretaker.10`)

## Triggers (1)

Events this event fires:

- [Welcome to the Delta Quadrant](https://www.stnewhorizons.org/ai/events/STH_caretaker.10.md) (`STH_caretaker.10`) - from option 1, option 2, option 3

## Event Chain

Part of a chain of 151 events linked by triggering. Chain start: [... Far as the human eye could see](https://www.stnewhorizons.org/ai/events/STH_caretaker.3.md) (`STH_caretaker.3`); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [... Far as the human eye could see](https://www.stnewhorizons.org/ai/events/STH_caretaker.3.md) (`STH_caretaker.3`)
- depth 1: [Welcome to the Delta Quadrant](https://www.stnewhorizons.org/ai/events/STH_caretaker.10.md) (`STH_caretaker.10`)
- depth 2: [... Far as the human eye could see](https://www.stnewhorizons.org/ai/events/STH_caretaker.4.md) (`STH_caretaker.4`) <- **this event**

## Flags set by this event

`VOY_Health_bad`, `VOY_Health_good`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
