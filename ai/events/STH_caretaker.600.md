# Caretaker - The Departure

- **Type:** Event
- **ID:** `STH_caretaker.600`
- **Listed in:** [Events > STH_caretaker](https://www.stnewhorizons.org/ai/events/groups/sth-caretaker.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_caretaker&selectedEvent=STH_caretaker.600](https://www.stnewhorizons.org/events.html?namespace=STH_caretaker&selectedEvent=STH_caretaker.600)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_caretaker` (faction: generic, category: misc, 137 events)
- **Title:** Caretaker - The Departure (text key `STH_caretaker.600.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_romulanTNG` ([image](https://www.stnewhorizons.org/pictures/romulanTNG+Era.webp))
- **Source file:** `STH_caretaker_events.txt`

## Description

Long-range scans have picked up the last known location of our operative, the information which contains information vital to the empire, the \[caretaker_start_location.GetName\] is an ideal rendezvous location The Havra is ready to depart on your command.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set global flag *"caretaker_event_in_progress"*
- Set country flag *"caretaker_event_started"*
- **The owner:**
  - **Random Planet Within Border:**
    - **Where:**
      - Has Carrier Flag: The Badlands OR Has Carrier Flag: Baku Metaphasic OR Has Carrier Flag: Bassen Rift
    - Remember this globally as target *"caretaker_start_location"*
- Spawn Hero Ship VOY ROM: **yes**
- **Create a new leader:**
  - Class: Legendary Leader
  - Species: Event Target:RomulanSpecies
  - Name: Idrys Rekhar
  - Gender: Female
  - +21 Set Age
  - +2 Skill
  - **Traits:**
    - Trait: Meticulous
    - Trait: Tal Shiar Operative
    - Trait: Intrepid Leader
  - **Effect:**
    - Recruitable: **no**
    - Recruitable: **yes**
    - Set leader flag *"rekhar"*
    - Hero Recruit Message: **yes**
- **The newly created leader:**
  - Remember this globally as target *"intrepidAdmiral_rom"*
- **Pick a random owned fleet:**
  - **Where:**
    - Fleet flag *"havra_spawned"* is set
  - **Set Location:**
    - **Target:** Root.capital_scope
    - +100 Distance
    - Angle:
  - Assign leader: Target "intrepidAdmiral rom"
  - Set fleet flag *"havra"*

## Options (3)

1. Set course.
2. No, we cannot help.
3. No, why should we?

## Option 1 of 3: Set course.

Button text key: `STH_caretaker.600.a`

### Effects

- **Enable special project:**
  - Name: Into the Storm We Go
  - Location: Event Target:Caretaker Start Location
  - Owner: Root

## Option 2 of 3: No, we cannot help.

Button text key: `STH_caretaker.600.b`

### Shows if

The option is only shown if:

- Is Xenophile

### Effects

- **The owner:**
  - Small Fixed Unity Cost: **yes**

## Option 3 of 3: No, why should we?

Button text key: `STH_caretaker.600.c`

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
- depth 10: [Caretaker - The Departure](https://www.stnewhorizons.org/ai/events/STH_caretaker.600.md) (`STH_caretaker.600`) <- **this event**

## Flags set by this event

`caretaker_event_in_progress`, `caretaker_event_started`, `havra`, `rekhar`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
