# The Space Age

- **Type:** Event
- **ID:** `preftl.1100`
- **Listed in:** [Events > preftl](https://www.stnewhorizons.org/ai/events/groups/preftl.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.1100](https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.1100)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `preftl` (faction: generic, category: misc, 111 events)
- **Title:** The Space Age (text key `preftl.1100.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM.capital_scope`
- **Picture:** `GFX_evt_space_station` ([image](https://www.stnewhorizons.org/pictures/space_station.webp))
- **Source file:** `first_contact_dlc_situation_events.txt`

## Description

The alien civilization on \[From.Capital.GetName\] has finished construction of its first interplanetary vessel in orbit of their homeworld. For better or worse, these aliens are now ready to join the galactic community and must be counted among the galaxy's current spacefaring races.

## Trigger Conditions

The event can only fire if:

- **The source -> The owner:**
  - **Not:** Country flag *"fircon_1495_fired"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Establish Communications No Message: From
- **Establish Contact:**
  - Who: From
  - Location: FROM.Capital Scope.Solar System

## Options (1)

1. It was only a matter of time.

## Option 1 of 1: It was only a matter of time.

Button text key: `preftl.1100.a`

## After Effects

Executed after the player has picked an option (whichever it is):

- ***Behind the scenes:***
  - **FROM:**
    - **The capital planet:**
      - **If the following is true:**
        - Has Observation Outpost: **yes**
      - **Then do:**
        - **Observation Outpost:**
          - Dismantle: **yes**
  - Trigger event [preftl.180](https://www.stnewhorizons.org/ai/events/preftl.180.md) after 1 days

## Triggered By (1)

Events that fire this event:

- [`preftl.1099`](https://www.stnewhorizons.org/ai/events/preftl.1099.md) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [\[From.GetName\]](https://www.stnewhorizons.org/ai/events/preftl.180.md) (`preftl.180`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 30 events linked by triggering. Chain start: [`preftl.0`](https://www.stnewhorizons.org/ai/events/preftl.0.md); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`preftl.0`](https://www.stnewhorizons.org/ai/events/preftl.0.md)
- depth 1: [`preftl.1099`](https://www.stnewhorizons.org/ai/events/preftl.1099.md)
- depth 2: [The Space Age](https://www.stnewhorizons.org/ai/events/preftl.1100.md) (`preftl.1100`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
