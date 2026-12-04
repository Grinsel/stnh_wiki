# Cold Fires - A New Array

- **Type:** Event
- **ID:** `STH_caretaker.101`
- **Listed in:** [Events > STH_caretaker](https://www.stnewhorizons.org/ai/events/groups/sth-caretaker.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_caretaker&selectedEvent=STH_caretaker.101](https://www.stnewhorizons.org/events.html?namespace=STH_caretaker&selectedEvent=STH_caretaker.101)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_caretaker` (faction: generic, category: misc, 137 events)
- **Title:** Cold Fires - A New Array (text key `STH_caretaker.101.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_caretakerArray` ([image](https://www.stnewhorizons.org/pictures/caretakerArray.webp))
- **Source file:** `STH_caretaker_events.txt`

## Description

After the staff briefing, the senior team point out that they have enough remains from the first caretaker to investigate a possible toxin that could be useful in the event the new Caretaker is not as benevolent as the last one. This would pose quite the moral dilemma, but in times like these sometimes the hard decisions need to be made.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"VOY_ColdFire"*

## Options (4)

1. For our own safety.
2. We will not be powerless.
3. Proceed, for the Empire.
4. We cannot do this.

## Option 1 of 4: For our own safety.

Button text key: `STH_caretaker.101.a`

### Shows if

The option is only shown if:

- Country flag *"united_federation_of_planets"* is set

### Effects

- **The owner:**
  - **Enable special project:**
    - Name: The Coldfires Toxin
    - Location: Root.Capital Scope
    - Owner: Root
- Set country flag *"VOY_ColdFire_toxin"*

### Flags set

`VOY_ColdFire_toxin`

## Option 2 of 4: We will not be powerless.

Button text key: `STH_caretaker.101.b`

### Shows if

The option is only shown if:

- Country flag *"cardassian_union"* is set

### Effects

- **The owner:**
  - **Enable special project:**
    - Name: The Coldfires Toxin
    - Location: Root.Capital Scope
    - Owner: Root
- Set country flag *"VOY_ColdFire_toxin"*

### Flags set

`VOY_ColdFire_toxin`

## Option 3 of 4: Proceed, for the Empire.

Button text key: `STH_caretaker.101.c`

### Shows if

The option is only shown if:

- Country flag *"romulan_star_empire"* is set

### Effects

- **The owner:**
  - **Enable special project:**
    - Name: The Coldfires Toxin
    - Location: Root.Capital Scope
    - Owner: Root
- Set country flag *"VOY_ColdFire_toxin"*

### Flags set

`VOY_ColdFire_toxin`

## Option 4 of 4: We cannot do this.

Button text key: `STH_caretaker.101.d`

### Effects

- Trigger event [STH_caretaker.102](https://www.stnewhorizons.org/ai/events/STH_caretaker.102.md) after 20 days

### Triggers events

- [Cold Fires - A New Array](https://www.stnewhorizons.org/ai/events/STH_caretaker.102.md) (`STH_caretaker.102`)

## Triggered By (1)

Events that fire this event:

- [Cold Fires](https://www.stnewhorizons.org/ai/events/STH_caretaker.100.md) (`STH_caretaker.100`) - via option 1 "Set a course maximum warp."

## Triggers (1)

Events this event fires:

- [Cold Fires - A New Array](https://www.stnewhorizons.org/ai/events/STH_caretaker.102.md) (`STH_caretaker.102`) - from option 4

## Event Chain

Part of a chain of 151 events linked by triggering. Chain start: [... Far as the human eye could see](https://www.stnewhorizons.org/ai/events/STH_caretaker.3.md) (`STH_caretaker.3`); this event is at depth 10.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [... Far as the human eye could see](https://www.stnewhorizons.org/ai/events/STH_caretaker.3.md) (`STH_caretaker.3`)
- depth 1: [Welcome to the Delta Quadrant](https://www.stnewhorizons.org/ai/events/STH_caretaker.10.md) (`STH_caretaker.10`)
- depth 2: [Aunt Adah's Farm](https://www.stnewhorizons.org/ai/events/STH_caretaker.11.md) (`STH_caretaker.11`)
- depth 3: [An intervention](https://www.stnewhorizons.org/ai/events/STH_caretaker.13.md) (`STH_caretaker.13`)
- depth 4: [A debt that can never be repaid](https://www.stnewhorizons.org/ai/events/STH_caretaker.14.md) (`STH_caretaker.14`)
- depth 5: [`STH_caretaker.15`](https://www.stnewhorizons.org/ai/events/STH_caretaker.15.md)
- depth 6: [Incoming Transmission from \[delta_quadrant_hostile_1.GetSpeciesName\].](https://www.stnewhorizons.org/ai/events/STH_caretaker.16.md) (`STH_caretaker.16`)
- depth 7: [`STH_caretaker.21`](https://www.stnewhorizons.org/ai/events/STH_caretaker.21.md)
- depth 8: [Ship Destroyed](https://www.stnewhorizons.org/ai/events/STH_caretaker.1000.md) (`STH_caretaker.1000`)
- depth 9: [Cold Fires - A New Array](https://www.stnewhorizons.org/ai/events/STH_caretaker.102.md) (`STH_caretaker.102`)
- depth 10: [Cold Fires - A New Array](https://www.stnewhorizons.org/ai/events/STH_caretaker.101.md) (`STH_caretaker.101`) <- **this event**

## Flags set by this event

`VOY_ColdFire`, `VOY_ColdFire_toxin`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
