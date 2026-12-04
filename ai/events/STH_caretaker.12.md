# Open Fire on the Caretaker Array

- **Type:** Event
- **ID:** `STH_caretaker.12`
- **Listed in:** [Events > STH_caretaker](https://www.stnewhorizons.org/ai/events/groups/sth-caretaker.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_caretaker&selectedEvent=STH_caretaker.12](https://www.stnewhorizons.org/events.html?namespace=STH_caretaker&selectedEvent=STH_caretaker.12)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_caretaker` (faction: generic, category: misc, 137 events)
- **Title:** Open Fire on the Caretaker Array (text key `STH_caretaker.12.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Location scope:** `event_target:caretaker_start_location`
- **Picture:** `sth_GFX_evt_starfleetVoyager` ([image](https://www.stnewhorizons.org/pictures/starfleetVoyager.webp))
- **Source file:** `STH_caretaker_events.txt`

## Description

Our weapons appear to have no impact on the giant structure, Tactical reports a massive power build up from within the Array, without warning it unleashed a massive power surge towards its attacker. The Captain only has time to utter one last command.

## Options (1)

1. All hands, abandon shi-...

## Option 1 of 1: All hands, abandon shi-...

Button text key: `STH_caretaker.12.a`

## After Effects

Executed after the player has picked an option (whichever it is):

- ***Behind the scenes:***
  - **The owner:**
    - **Pick a random owned fleet:**
      - **Where:**
        - Fleet flag *"voyager"* is set
      - Destroy Fleet: This
    - **Random Situation:**
      - **Where:**
        - Is Situation Type: The journey of the lost Voyager
      - Abort Situation: This
- ***Behind the scenes:***
  - **The owner:**
    - **Pick a random owned fleet:**
      - **Where:**
        - Fleet flag *"havra"* is set
      - **The fleet:**
        - Destroy Fleet: This
- ***Behind the scenes:***
  - **The owner:**
    - **Pick a random owned fleet:**
      - **Where:**
        - Fleet flag *"vetar"* is set
      - Destroy Fleet: This

## Triggered By (1)

Events that fire this event:

- [Welcome to the Delta Quadrant](https://www.stnewhorizons.org/ai/events/STH_caretaker.10.md) (`STH_caretaker.10`) - via option 2 "Red Alert, we will force answers from the station."

## Event Chain

Part of a chain of 151 events linked by triggering. Chain start: [... Far as the human eye could see](https://www.stnewhorizons.org/ai/events/STH_caretaker.3.md) (`STH_caretaker.3`); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [... Far as the human eye could see](https://www.stnewhorizons.org/ai/events/STH_caretaker.3.md) (`STH_caretaker.3`)
- depth 1: [Welcome to the Delta Quadrant](https://www.stnewhorizons.org/ai/events/STH_caretaker.10.md) (`STH_caretaker.10`)
- depth 2: [Open Fire on the Caretaker Array](https://www.stnewhorizons.org/ai/events/STH_caretaker.12.md) (`STH_caretaker.12`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
