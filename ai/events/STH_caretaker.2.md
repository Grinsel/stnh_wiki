# For I dipt into the future' ...

- **Type:** Event
- **ID:** `STH_caretaker.2`
- **Listed in:** [Events > STH_caretaker](https://www.stnewhorizons.org/ai/events/groups/sth-caretaker.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_caretaker&selectedEvent=STH_caretaker.2](https://www.stnewhorizons.org/events.html?namespace=STH_caretaker&selectedEvent=STH_caretaker.2)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_caretaker` (faction: generic, category: misc, 137 events)
- **Title:** For I dipt into the future' ... (text key `STH_caretaker.2.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_badlands` ([image](https://www.stnewhorizons.org/pictures/badlands.webp))
- **Source file:** `STH_caretaker_events.txt`

## Description

Long-range scans have picked up the last known location of the missing ship and the crew are ready to depart eager to test out the capabilities of the new vessel.

Morale is high and the crew are eager to return home after putting Voyager through her paces.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set global flag *"caretaker_event_in_progress"*
- Set country flag *"caretaker_event_started"*
- **The owner:**
  - **Random Planet Within Border:**
    - **Where:**
      - Has Carrier Flag: The Badlands OR Has Carrier Flag: Baku Metaphasic OR Has Carrier Flag: Bassen Rift OR Has Carrier Flag: Altamid Planet
    - Remember this globally as target *"caretaker_start_location"*

## Options (3)

1. Set a course...
2. No, we cannot help.
3. Why should we help?

## Option 1 of 3: Set a course...

Button text key: `STH_caretaker.2.a`

### Effects

- **Enable special project:**
  - Name: Into the Storm We Go
  - Location: Event Target:Caretaker Start Location
  - Owner: Root

## Option 2 of 3: No, we cannot help.

Button text key: `STH_caretaker.2.b`

### Shows if

The option is only shown if:

- Is Xenophile

### Effects

- **The owner:**
  - Small Fixed Unity Cost: **yes**

## Option 3 of 3: Why should we help?

Button text key: `STH_caretaker.2.c`

### Shows if

The option is only shown if:

- Is not Xenophile

## Triggered By (1)

Events that fire this event:

- [Caretaker Part 1](https://www.stnewhorizons.org/ai/events/STH_caretaker.1.md) (`STH_caretaker.1`) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 10.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md)
- depth 4: [USS Titan NCC-1777 Commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.528.md) (`STH_shipyards.528`)
- depth 5: [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.30.md) (`STH_shipyards.30`)
- depth 6: [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.29.md) (`STH_shipyards.29`)
- depth 7: [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.32.md) (`STH_shipyards.32`)
- depth 8: [`STH_shipyards.515`](https://www.stnewhorizons.org/ai/events/STH_shipyards.515.md)
- depth 9: [Caretaker Part 1](https://www.stnewhorizons.org/ai/events/STH_caretaker.1.md) (`STH_caretaker.1`)
- depth 10: [For I dipt into the future' ...](https://www.stnewhorizons.org/ai/events/STH_caretaker.2.md) (`STH_caretaker.2`) <- **this event**

## Flags set by this event

`caretaker_event_in_progress`, `caretaker_event_started`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
