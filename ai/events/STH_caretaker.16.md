# Incoming Transmission from \[delta_quadrant_hostile_1.GetSpeciesName\].

- **Type:** Event
- **ID:** `STH_caretaker.16`
- **Listed in:** [Events > STH_caretaker](https://www.stnewhorizons.org/ai/events/groups/sth-caretaker.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_caretaker&selectedEvent=STH_caretaker.16](https://www.stnewhorizons.org/events.html?namespace=STH_caretaker&selectedEvent=STH_caretaker.16)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_caretaker` (faction: generic, category: misc, 137 events)
- **Title:** Incoming Transmission from \[delta_quadrant_hostile_1.GetSpeciesName\]. (text key `STH_caretaker.16.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `earth_room` ([image](https://www.stnewhorizons.org/pictures/earth_room.webp))
- **Source file:** `STH_caretaker_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

Greetings \[voyaging_ship_leader.GetName\] we are the \[delta_quadrant_hostile_1.GetSpeciesName\] and we have long had ambitions to secure the Array in this system for ourselves. We have been outcast from our society and apologise for the earlier misunderstanding.

This technology will give us the power to rise up and undo the wrongs brought upon us. We overheard your message and know that you want to return home. Do so with our blessing and leave the Array in our safe hands. Think of your crew Captain.

**Condition** (this text is used if):

- Country flag *"saved_delta_alien"* is set

## Description variant 2 of 2

Greetings \[voyaging_ship_leader.GetName\] we are the \[delta_quadrant_hostile_1.GetSpeciesName\] we see and admire your impressive vessel, your technology is most impressive, we have long had ambitions to secure the Array in this system for ourselves, having been outcast from our society to fend for ourselves. This technology will give us the power to rise up and undo the wrongs brought upon us. We overheard your message and know that you want to return home. Do so with our blessing and leave the Array in our safe hands, think of your crew wise Captain.

**Condition** (this text is used if):

- Country flag *"delta_alien_dead"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"delta_hostile"* is set
  - Remember this as target *"delta_hostile_species"*
- **Target "delta quadrant hostile 1":**
  - Remember this as target *"delta_quadrant_hostile_1_attackers"*
  - Establish Communications No Message: Root

## Options (8)

1. This technology is not safe in your hands. Destroy the Caretaker Array!
2. This technology is not safe in your hands. Destroy the Caretaker Array!
3. This technology is not safe in your hands. Destroy the Caretaker Array!
4. This technology is not safe in your hands. Destroy the Caretaker Array!
5. We must go home; the Array is yours.
6. We must go home; the Array is yours.
7. We must go home; the Array is yours.
8. We must go home; the Array is yours.

## Option 1 of 8: This technology is not safe in your hands. Destroy the Caretaker Array!

Button text key: `STH_caretaker.16.a`

### Shows if

The option is only shown if:

- Country flag *"VOY_Health_good"* is set
- Country flag *"saved_delta_alien"* is set

### Effects

- **Response text:** You have made an enemy today.
- Trigger event [STH_caretaker.17](https://www.stnewhorizons.org/ai/events/STH_caretaker.17.md) after 10 days

### Triggers events

- [`STH_caretaker.17`](https://www.stnewhorizons.org/ai/events/STH_caretaker.17.md)

## Option 2 of 8: This technology is not safe in your hands. Destroy the Caretaker Array!

Button text key: `STH_caretaker.16.b`

### Shows if

The option is only shown if:

- Country flag *"VOY_Health_good"* is set
- Country flag *"delta_alien_dead"* is set

### Effects

- **Response text:** Then die like your alien friend.
- Trigger event [STH_caretaker.20](https://www.stnewhorizons.org/ai/events/STH_caretaker.20.md) after 10 days

### Triggers events

- [`STH_caretaker.20`](https://www.stnewhorizons.org/ai/events/STH_caretaker.20.md)

## Option 3 of 8: This technology is not safe in your hands. Destroy the Caretaker Array!

Button text key: `STH_caretaker.16.c`

### Shows if

The option is only shown if:

- Country flag *"VOY_Health_bad"* is set
- Country flag *"saved_delta_alien"* is set

### Effects

- **Response text:** You are in no shape to defy us.
- Trigger event [STH_caretaker.21](https://www.stnewhorizons.org/ai/events/STH_caretaker.21.md) after 10 days

### Triggers events

- [`STH_caretaker.21`](https://www.stnewhorizons.org/ai/events/STH_caretaker.21.md)

## Option 4 of 8: This technology is not safe in your hands. Destroy the Caretaker Array!

Button text key: `STH_caretaker.16.d`

### Shows if

The option is only shown if:

- Country flag *"VOY_Health_bad"* is set
- Country flag *"delta_alien_dead"* is set

### Effects

- **Response text:** You will regret this decision.
- Trigger event [STH_caretaker.22](https://www.stnewhorizons.org/ai/events/STH_caretaker.22.md) after 10 days

### Triggers events

- [`STH_caretaker.22`](https://www.stnewhorizons.org/ai/events/STH_caretaker.22.md)

## Option 5 of 8: We must go home; the Array is yours.

Button text key: `STH_caretaker.16.e`

### Shows if

The option is only shown if:

- Country flag *"saved_delta_alien"* is set
- Country flag *"VOY_Health_good"* is set

### Effects

- **Response text:** You have made a wise decision, go in peace.
- Trigger event [STH_caretaker.23](https://www.stnewhorizons.org/ai/events/STH_caretaker.23.md) after 10 days

### Triggers events

- [`STH_caretaker.23`](https://www.stnewhorizons.org/ai/events/STH_caretaker.23.md)

## Option 6 of 8: We must go home; the Array is yours.

Button text key: `STH_caretaker.16.f`

### Shows if

The option is only shown if:

- Country flag *"saved_delta_alien"* is set
- Country flag *"VOY_Health_bad"* is set

### Effects

- **Response text:** You have made the right choice.
- Trigger event [STH_caretaker.24](https://www.stnewhorizons.org/ai/events/STH_caretaker.24.md) after 10 days

### Triggers events

- [`STH_caretaker.24`](https://www.stnewhorizons.org/ai/events/STH_caretaker.24.md)

## Option 7 of 8: We must go home; the Array is yours.

Button text key: `STH_caretaker.16.g`

### Shows if

The option is only shown if:

- Country flag *"delta_alien_dead"* is set
- Country flag *"VOY_Health_good"* is set

### Effects

- **Response text:** A wise move, you now leave here at once.
- Trigger event [STH_caretaker.25](https://www.stnewhorizons.org/ai/events/STH_caretaker.25.md) after 10 days

### Triggers events

- [`STH_caretaker.25`](https://www.stnewhorizons.org/ai/events/STH_caretaker.25.md)

## Option 8 of 8: We must go home; the Array is yours.

Button text key: `STH_caretaker.16.h`

### Shows if

The option is only shown if:

- Country flag *"delta_alien_dead"* is set
- Country flag *"VOY_Health_bad"* is set

### Effects

- **Response text:** You would never have stood a chance against our might.
- Trigger event [STH_caretaker.26](https://www.stnewhorizons.org/ai/events/STH_caretaker.26.md) after 10 days

### Triggers events

- [`STH_caretaker.26`](https://www.stnewhorizons.org/ai/events/STH_caretaker.26.md)

## Triggered By (1)

Events that fire this event:

- [`STH_caretaker.15`](https://www.stnewhorizons.org/ai/events/STH_caretaker.15.md) - via its own effects (not a specific option)

## Triggers (8)

Events this event fires:

- [`STH_caretaker.17`](https://www.stnewhorizons.org/ai/events/STH_caretaker.17.md) - from option 1
- [`STH_caretaker.20`](https://www.stnewhorizons.org/ai/events/STH_caretaker.20.md) - from option 2
- [`STH_caretaker.21`](https://www.stnewhorizons.org/ai/events/STH_caretaker.21.md) - from option 3
- [`STH_caretaker.22`](https://www.stnewhorizons.org/ai/events/STH_caretaker.22.md) - from option 4
- [`STH_caretaker.23`](https://www.stnewhorizons.org/ai/events/STH_caretaker.23.md) - from option 5
- [`STH_caretaker.24`](https://www.stnewhorizons.org/ai/events/STH_caretaker.24.md) - from option 6
- [`STH_caretaker.25`](https://www.stnewhorizons.org/ai/events/STH_caretaker.25.md) - from option 7
- [`STH_caretaker.26`](https://www.stnewhorizons.org/ai/events/STH_caretaker.26.md) - from option 8

## Event Chain

Part of a chain of 151 events linked by triggering. Chain start: [... Far as the human eye could see](https://www.stnewhorizons.org/ai/events/STH_caretaker.3.md) (`STH_caretaker.3`); this event is at depth 6.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [... Far as the human eye could see](https://www.stnewhorizons.org/ai/events/STH_caretaker.3.md) (`STH_caretaker.3`)
- depth 1: [Welcome to the Delta Quadrant](https://www.stnewhorizons.org/ai/events/STH_caretaker.10.md) (`STH_caretaker.10`)
- depth 2: [Aunt Adah's Farm](https://www.stnewhorizons.org/ai/events/STH_caretaker.11.md) (`STH_caretaker.11`)
- depth 3: [An intervention](https://www.stnewhorizons.org/ai/events/STH_caretaker.13.md) (`STH_caretaker.13`)
- depth 4: [A debt that can never be repaid](https://www.stnewhorizons.org/ai/events/STH_caretaker.14.md) (`STH_caretaker.14`)
- depth 5: [`STH_caretaker.15`](https://www.stnewhorizons.org/ai/events/STH_caretaker.15.md)
- depth 6: [Incoming Transmission from \[delta_quadrant_hostile_1.GetSpeciesName\].](https://www.stnewhorizons.org/ai/events/STH_caretaker.16.md) (`STH_caretaker.16`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
