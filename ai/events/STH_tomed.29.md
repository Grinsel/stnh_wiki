# The Treaty of Algeron

- **Type:** Event
- **ID:** `STH_tomed.29`
- **Listed in:** [Events > STH_tomed](https://www.stnewhorizons.org/ai/events/groups/sth-tomed.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_tomed&selectedEvent=STH_tomed.29](https://www.stnewhorizons.org/events.html?namespace=STH_tomed&selectedEvent=STH_tomed.29)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_tomed` (faction: romulan, category: misc, 45 events)
- **Title:** The Treaty of Algeron (text key `STH_tomed.29.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_silenceHasLease2` ([image](https://www.stnewhorizons.org/pictures/silenceHasLease2.webp))
- **Source file:** `STH_tomed_incident_events.txt`

## Description

As \[algeron_negotiator.GetName\] on board the \[algeron_ship.GetName\] arrives at the talks, both sides sit around the table and prepare to attempt a diplomatic solution.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remember this as target *"algeron_ship"*
- **The fleet:**
  - **The leader:**
    - +150 Add Experience
    - Set leader flag *"algeron_negotiator"*
    - Remember this as target *"algeron_negotiator"*

## Options (1)

1. Insist on the withdrawal of all troops.

## Option 1 of 1: Insist on the withdrawal of all troops.

Button text key: `STH_tomed.29.a`

### Effects

- ***Behind the scenes:***
  - **Pick a random country:**
    - **Where:**
      - Country flag *"romulan_star_empire"* is set
    - Trigger event [STH_tomed.30](https://www.stnewhorizons.org/ai/events/STH_tomed.30.md) after 1 days

### Triggers events

- [The Treaty of Algeron](https://www.stnewhorizons.org/ai/events/STH_tomed.30.md) (`STH_tomed.30`)

## Triggered By (1)

Events that fire this event:

- [The Treaty of Algeron](https://www.stnewhorizons.org/ai/events/STH_tomed.28.md) (`STH_tomed.28`) - via option 4 "Send the Military Flagship."

## Triggers (1)

Events this event fires:

- [The Treaty of Algeron](https://www.stnewhorizons.org/ai/events/STH_tomed.30.md) (`STH_tomed.30`) - from option 1

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 12.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md)
- depth 4: [Tal Shiar Report](https://www.stnewhorizons.org/ai/events/STH_tomed.2.md) (`STH_tomed.2`)
- depth 5: [Starfleet Security Report](https://www.stnewhorizons.org/ai/events/STH_tomed.3.md) (`STH_tomed.3`)
- depth 6: [Federation provocation](https://www.stnewhorizons.org/ai/events/STH_tomed.11.md) (`STH_tomed.11`)
- depth 7: [The Tomed Incident](https://www.stnewhorizons.org/ai/events/STH_tomed.16.md) (`STH_tomed.16`)
- depth 8: [`STH_tomed.20`](https://www.stnewhorizons.org/ai/events/STH_tomed.20.md)
- depth 9: [Starfleet Security Meeting](https://www.stnewhorizons.org/ai/events/STH_tomed.23.md) (`STH_tomed.23`)
- depth 10: [Incoming Message from Starfleet](https://www.stnewhorizons.org/ai/events/STH_tomed.25.md) (`STH_tomed.25`)
- depth 11: [The Treaty of Algeron](https://www.stnewhorizons.org/ai/events/STH_tomed.28.md) (`STH_tomed.28`)
- depth 12: [The Treaty of Algeron](https://www.stnewhorizons.org/ai/events/STH_tomed.29.md) (`STH_tomed.29`) <- **this event**

## Flags set by this event

`algeron_negotiator`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
