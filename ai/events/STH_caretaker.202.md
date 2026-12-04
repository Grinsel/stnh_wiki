# Endgame

- **Type:** Event
- **ID:** `STH_caretaker.202`
- **Listed in:** [Events > STH_caretaker](https://www.stnewhorizons.org/ai/events/groups/sth-caretaker.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_caretaker&selectedEvent=STH_caretaker.202](https://www.stnewhorizons.org/events.html?namespace=STH_caretaker&selectedEvent=STH_caretaker.202)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_caretaker` (faction: generic, category: misc, 137 events)
- **Title:** Endgame (text key `STH_caretaker.202.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `earth_room` ([image](https://www.stnewhorizons.org/pictures/earth_room.webp))
- **Source file:** `STH_caretaker_events.txt`

## Description (3 variants)

The event text has 3 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 3

Federation scum, we are the Undine - the weak will perish and your species are next. You are too late, we have already sent an advanced party through the conduit towards your homeworld.

## Description variant 2 of 3

Romulan scum, we are the Undine - the weak will perish and your species are next. You are too late, we have already sent an advanced party through the conduit towards your homeworld.

## Description variant 3 of 3

Cardassian scum, we are the Undine - the weak will perish and your species are next. You are too late, we have already sent an advanced party through the conduit towards your homeworld.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"undine_vanguard"* is set
  - Remember this as target *"8472"*
  - `_hostile_1delta_hostile_species = true`

## Options (4)

1. Sacrifice the ship, this conduit must be destroyed.
2. Destroy conduit and return home.
3. The science officer steps forward, using the deflector dish we could send out a pulse that will overload the conduits ability to tap into Fluidic space, this will cut our journey time home, we could warn everyone.
4. We could modify the cure we investigated into a weapon, it will do the most damage and permanently shut down the conduit. With luck it will destroy the Undine vessels on the way through.

## Option 1 of 4: Sacrifice the ship, this conduit must be destroyed.

Button text key: `STH_caretaker.202.a`

### Effects

- **Response text:** We cannot leave this conduit in the hands of the Undine, the lives of everyone we love at home rests on us...
- Trigger event [STH_caretaker.203](https://www.stnewhorizons.org/ai/events/STH_caretaker.203.md) after 3 days
- Set country flag *"VOY_Endgame_sacrifice"*
- **Random Situation:**
  - **Where:**
    - Is Situation Type: The journey of the lost Voyager
  - Abort Situation: This

### Triggers events

- [Endgame](https://www.stnewhorizons.org/ai/events/STH_caretaker.203.md) (`STH_caretaker.203`)

### Flags set

`VOY_Endgame_sacrifice`

## Option 2 of 4: Destroy conduit and return home.

Button text key: `STH_caretaker.202.b`

### Shows if

The option is only shown if:

- Country flag *"VOY_Health_good"* is set
- Country flag *"delta_alien_dead"* is set

### Effects

- **Response text:** We shall set a course for the conduit, load torpedoes and prepare to fire as we enter the event horizon It will be risky but we can get home and strike a blow against the Undine.
- Trigger event [STH_caretaker.204](https://www.stnewhorizons.org/ai/events/STH_caretaker.204.md) after 20 days
- Set country flag *"VOY_Endgame_conduit_1"*
- **Random Situation:**
  - **Where:**
    - Is Situation Type: The journey of the lost Voyager
  - Abort Situation: This

### Triggers events

- [Incoming Transmission](https://www.stnewhorizons.org/ai/events/STH_caretaker.204.md) (`STH_caretaker.204`)

### Flags set

`VOY_Endgame_conduit_1`

## Option 3 of 4: The science officer steps forward, using the deflector dish we could send out a pulse that will overload the conduits ability to tap into Fluidic space, this will cut our journey time home, we could warn everyone.

Button text key: `STH_caretaker.202.c.response`

### Shows if

The option is only shown if:

- Country flag *"VOY_Health_bad"* is set
- Country flag *"saved_delta_alien"* is set

### Effects

- **Response text:** The science officer steps forward, using the deflector dish we could send out a pulse that will overload the conduits ability to tap into Fluidic space, this will cut our journey time home, we could warn everyone.
- Trigger event [STH_caretaker.204](https://www.stnewhorizons.org/ai/events/STH_caretaker.204.md) after 5 days
- **Random Situation:**
  - **Where:**
    - Is Situation Type: The journey of the lost Voyager
  - Abort Situation: This

### Triggers events

- [Incoming Transmission](https://www.stnewhorizons.org/ai/events/STH_caretaker.204.md) (`STH_caretaker.204`)

## Option 4 of 4: We could modify the cure we investigated into a weapon, it will do the most damage and permanently shut down the conduit. With luck it will destroy the Undine vessels on the way through.

Button text key: `STH_caretaker.202.d.response`

### Shows if

The option is only shown if:

- Country flag *"VOY_ColdFire_toxin"* is set

### Effects

- **Response text:** We could modify the cure we investigated into a weapon, it will do the most damage and permanently shut down the conduit. With luck it will destroy the Undine vessels on the way through.
- Trigger event [STH_caretaker.204](https://www.stnewhorizons.org/ai/events/STH_caretaker.204.md) after 20 days
- Set country flag *"VOY_Endgame_toxin_torp"*
- **Random Situation:**
  - **Where:**
    - Is Situation Type: The journey of the lost Voyager
  - Abort Situation: This

### Triggers events

- [Incoming Transmission](https://www.stnewhorizons.org/ai/events/STH_caretaker.204.md) (`STH_caretaker.204`)

### Flags set

`VOY_Endgame_toxin_torp`

## Triggered By (1)

Events that fire this event:

- [Endgame - Staging Ground](https://www.stnewhorizons.org/ai/events/STH_caretaker.201.md) (`STH_caretaker.201`) - via option 1 "All hands, Red Alert!"

## Triggers (2)

Events this event fires:

- [Endgame](https://www.stnewhorizons.org/ai/events/STH_caretaker.203.md) (`STH_caretaker.203`) - from option 1
- [Incoming Transmission](https://www.stnewhorizons.org/ai/events/STH_caretaker.204.md) (`STH_caretaker.204`) - from option 2, option 3, option 4

## Event Chain

Part of a chain of 151 events linked by triggering. Chain start: [... Far as the human eye could see](https://www.stnewhorizons.org/ai/events/STH_caretaker.3.md) (`STH_caretaker.3`); this event is at depth 21.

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
- depth 10: [Cold Fires - The Ocampa](https://www.stnewhorizons.org/ai/events/STH_caretaker.103.md) (`STH_caretaker.103`)
- depth 11: [Cold Fires - The Meeting](https://www.stnewhorizons.org/ai/events/STH_caretaker.104.md) (`STH_caretaker.104`)
- depth 12: [The Second Caretaker](https://www.stnewhorizons.org/ai/events/STH_caretaker.105.md) (`STH_caretaker.105`)
- depth 13: [`STH_caretaker.111`](https://www.stnewhorizons.org/ai/events/STH_caretaker.111.md)
- depth 14: [Cold Fires - Time to Go Home](https://www.stnewhorizons.org/ai/events/STH_caretaker.112.md) (`STH_caretaker.112`)
- depth 15: [The Endgame](https://www.stnewhorizons.org/ai/events/STH_caretaker.1005.md) (`STH_caretaker.1005`)
- depth 16: [The Endgame - Home](https://www.stnewhorizons.org/ai/events/STH_caretaker.1006.md) (`STH_caretaker.1006`)
- depth 17: [`STH_caretaker.2000`](https://www.stnewhorizons.org/ai/events/STH_caretaker.2000.md)
- depth 18: [Endgame - The Fluidic Invasion](https://www.stnewhorizons.org/ai/events/STH_caretaker.205.md) (`STH_caretaker.205`)
- depth 19: [Endgame - Victory](https://www.stnewhorizons.org/ai/events/STH_caretaker.208.md) (`STH_caretaker.208`)
- depth 20: [Incoming Transmission](https://www.stnewhorizons.org/ai/events/STH_caretaker.204.md) (`STH_caretaker.204`)
- depth 21: [Endgame](https://www.stnewhorizons.org/ai/events/STH_caretaker.202.md) (`STH_caretaker.202`) <- **this event**

## Flags set by this event

`VOY_Endgame_conduit_1`, `VOY_Endgame_sacrifice`, `VOY_Endgame_toxin_torp`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
