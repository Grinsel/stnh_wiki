# Greetings from the Think Tank

- **Type:** Event
- **ID:** `STH_caretaker.82`
- **Listed in:** [Events > STH_caretaker](https://www.stnewhorizons.org/ai/events/groups/sth-caretaker.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_caretaker&selectedEvent=STH_caretaker.82](https://www.stnewhorizons.org/events.html?namespace=STH_caretaker&selectedEvent=STH_caretaker.82)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_caretaker` (faction: generic, category: misc, 137 events)
- **Title:** Greetings from the Think Tank (text key `STH_caretaker.82.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `ethic_spaceship_room` ([image](https://www.stnewhorizons.org/pictures/ethic_spaceship_room.webp))
- **Source file:** `STH_caretaker_events.txt`

## Description (3 variants)

The event text has 3 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 3

Greetings \[root.GetName\], we are the the collective known as the Think Tank, we have followed your ship through this sector and using our advanced cloaking technology we have remained hidden, observing your struggles and looking for a sign of something that may be of interest to us. We see that your species is intelligent and resourceful and to have survived an attack from the Undine peaks our interest. The species that you encountered go by many names - the Undine to most, Species 8472 to some, but to all they are a deadly foe - who seek out nothing but the destruction of anyone they encounter. But Human, this is of little interest to us, we seek only what is rare and of value ... knowledge. If you can share something of value to us, we will help you through this dangerous territory, does this sound like a fair trade human?

## Description variant 2 of 3

Greetings \[root.GetName\], we are the the collective known as the Think Tank, we have followed your ship through this sector and using our advanced cloaking technology we have remained hidden, observing your struggles and looking for a sign of something that may be of interest to us. We see that your species is uniquely cunning and deceptive and that you managed to have survived an attack from the Undine peaks our interest. The species that you encountered goes by many names - the Undine to most, Species 8472 to some, but to all they are a deadly foe - who seek out nothing but the destruction of anyone they encounter. But Romulan, your struggles are of little concern to us, we seek knowledge, science and the unknown. If you can share something of value to us, we will help you through this dangerous territory, does this sound like a fair trade ?

## Description variant 3 of 3

Greetings \[root.GetName\], we are the the collective known as the Think Tank, we have followed your ship through this sector and using our advanced cloaking technology we have remained hidden, we are continually amazed that you have made it this far and although we suspect luck or brute force we suspect there maybe something we have missed in your ship and crew. We see that your species is devious and resilient and to have survived an attack from the Undine peaks our interest. The species that you encountered go by many names - the Undine to most, Species 8472 to some, but to all they are a deadly foe - who seek out nothing but the destruction of anyone they encounter. But Gul Evek, this is of little interest to us, we seek only what is rare and of value ... knowledge. If you can share something of value to us, we will help you through this dangerous territory, does this sound like a fair trade or shall we explain it slower?

## Options (3)

1. We have a cure to the Undine infection.
2. Our Science Officer is exceptional and worthy of a higher calling.
3. We have nothing to offer you.

## Option 1 of 3: We have a cure to the Undine infection.

Button text key: `STH_caretaker.82.a`

**Tooltip:** *Give up Undine Virus Cure.* (key `STH_caretaker.82.a.tooltip`)

### Shows if

The option is only shown if:

- Country flag *"VOY_undine_cure"* is set

### Effects

- Set country flag *"VOY_thinktank_accept"*
- Remove country flag *"VOY_undine_cure"*
- **The owner:**
  - Trigger event [STH_caretaker.83](https://www.stnewhorizons.org/ai/events/STH_caretaker.83.md) after 2 days (random delay up to 1 days)

### Triggers events

- [The Scorpion - The escape](https://www.stnewhorizons.org/ai/events/STH_caretaker.83.md) (`STH_caretaker.83`)

### Flags set

`VOY_thinktank_accept`

## Option 2 of 3: Our Science Officer is exceptional and worthy of a higher calling.

Button text key: `STH_caretaker.82.b`

**Tooltip:** *Hand over your science offer, but keep the cure.* (key `STH_caretaker.82.b.tooltip`)

### Shows if

The option is only shown if:

- **Not:** Country flag *"VOY_undine_cure"* is set

### Effects

- Set country flag *"VOY_thinktank_accept"*
- Set country flag *"VOY_crew_science_dead"*
- **The owner:**
  - Trigger event [STH_caretaker.83](https://www.stnewhorizons.org/ai/events/STH_caretaker.83.md) after 2 days (random delay up to 1 days)

### Triggers events

- [The Scorpion - The escape](https://www.stnewhorizons.org/ai/events/STH_caretaker.83.md) (`STH_caretaker.83`)

### Flags set

`VOY_crew_science_dead`, `VOY_thinktank_accept`

## Option 3 of 3: We have nothing to offer you.

Button text key: `STH_caretaker.82.c`

**Tooltip:** *Accept the risk and harder choice, battle on without sacrificing the cure or officer.* (key `STH_caretaker.82.c.tooltip`)

### Effects

- Set country flag *"VOY_thinktank_reject"*
- **The owner:**
  - Trigger event [STH_caretaker.84](https://www.stnewhorizons.org/ai/events/STH_caretaker.84.md) after 2 days (random delay up to 1 days)
- Set variable *"voyaging_leader_health"* = -20

### Triggers events

- [The Scorpion - The escape](https://www.stnewhorizons.org/ai/events/STH_caretaker.84.md) (`STH_caretaker.84`)

### Flags set

`VOY_thinktank_reject`

## Triggered By (4)

Events that fire this event:

- [A Derelict Ship](https://www.stnewhorizons.org/ai/events/STH_caretaker.76.md) (`STH_caretaker.76`) - via option 1 "OK."
- [Science Officer's death](https://www.stnewhorizons.org/ai/events/STH_caretaker.79.md) (`STH_caretaker.79`) - via option 1 "Understood."
- [Security Officer's death](https://www.stnewhorizons.org/ai/events/STH_caretaker.80.md) (`STH_caretaker.80`) - via option 1 "Understood."
- [A cure at last](https://www.stnewhorizons.org/ai/events/STH_caretaker.81.md) (`STH_caretaker.81`) - via option 1 "On screen."

## Triggers (2)

Events this event fires:

- [The Scorpion - The escape](https://www.stnewhorizons.org/ai/events/STH_caretaker.83.md) (`STH_caretaker.83`) - from option 1, option 2
- [The Scorpion - The escape](https://www.stnewhorizons.org/ai/events/STH_caretaker.84.md) (`STH_caretaker.84`) - from option 3

## Event Chain

Part of a chain of 151 events linked by triggering. Chain start: [... Far as the human eye could see](https://www.stnewhorizons.org/ai/events/STH_caretaker.3.md) (`STH_caretaker.3`); this event is at depth 14.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [... Far as the human eye could see](https://www.stnewhorizons.org/ai/events/STH_caretaker.3.md) (`STH_caretaker.3`)
- depth 1: [Welcome to the Delta Quadrant](https://www.stnewhorizons.org/ai/events/STH_caretaker.10.md) (`STH_caretaker.10`)
- depth 2: [Aunt Adah's Farm](https://www.stnewhorizons.org/ai/events/STH_caretaker.11.md) (`STH_caretaker.11`)
- depth 3: [An intervention](https://www.stnewhorizons.org/ai/events/STH_caretaker.13.md) (`STH_caretaker.13`)
- depth 4: [A debt that can never be repaid](https://www.stnewhorizons.org/ai/events/STH_caretaker.14.md) (`STH_caretaker.14`)
- depth 5: [`STH_caretaker.15`](https://www.stnewhorizons.org/ai/events/STH_caretaker.15.md)
- depth 6: [Incoming Transmission from \[delta_quadrant_hostile_1.GetSpeciesName\].](https://www.stnewhorizons.org/ai/events/STH_caretaker.16.md) (`STH_caretaker.16`)
- depth 7: [`STH_caretaker.17`](https://www.stnewhorizons.org/ai/events/STH_caretaker.17.md)
- depth 8: [The adventure continues](https://www.stnewhorizons.org/ai/events/STH_caretaker.18.md) (`STH_caretaker.18`)
- depth 9: [Basics](https://www.stnewhorizons.org/ai/events/STH_caretaker.40.md) (`STH_caretaker.40`)
- depth 10: [The next adventure awaits](https://www.stnewhorizons.org/ai/events/STH_caretaker.73.md) (`STH_caretaker.73`)
- depth 11: [North West Passage](https://www.stnewhorizons.org/ai/events/STH_caretaker.74.md) (`STH_caretaker.74`)
- depth 12: [A Derelict Ship](https://www.stnewhorizons.org/ai/events/STH_caretaker.75.md) (`STH_caretaker.75`)
- depth 13: [A Derelict Ship](https://www.stnewhorizons.org/ai/events/STH_caretaker.76.md) (`STH_caretaker.76`)
- depth 14: [Greetings from the Think Tank](https://www.stnewhorizons.org/ai/events/STH_caretaker.82.md) (`STH_caretaker.82`) <- **this event**

## Flags set by this event

`VOY_crew_science_dead`, `VOY_thinktank_accept`, `VOY_thinktank_reject`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
