# The enemy of my enemy...

- **Type:** Event
- **ID:** `STH_caretaker.703`
- **Listed in:** [Events > STH_caretaker](https://www.stnewhorizons.org/ai/events/groups/sth-caretaker.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_caretaker&selectedEvent=STH_caretaker.703](https://www.stnewhorizons.org/events.html?namespace=STH_caretaker&selectedEvent=STH_caretaker.703)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_caretaker` (faction: generic, category: misc, 137 events)
- **Title:** The enemy of my enemy... (text key `STH_caretaker.703.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `starfleetvoy_room` ([image](https://www.stnewhorizons.org/pictures/starfleetvoy_room.webp))
- **Source file:** `STH_caretaker_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

Captains Log:

We have managed to evade the hostile ship inside a nearby nebula, but I suspect we are fortunate that they currently have little interest in our ship. However, this appears to be where our good fortune ends as our long-range scans pick up multiple battles between this new threat and the Borg effectively blocking our most direct route home.

I am reminded of the old earth saying The enemy of my enemy, is my friend and whilst the Borg could never be our allies if we want to continue this route home perhaps a temporary alliance is required.

## Description variant 2 of 2

Captains Log:

We have managed to evade the hostile ship inside a nearby nebula, but I suspect we are fortunate that they currently have little interest in our ship. However, this appears to be where our good fortune ends as our long-range scans pick up multiple battles between these two factions, effectively blocking our most direct route home.

I am reminded of the old earth saying The enemy of my enemy, is my friend and whilst there is something offputting about both sides, I fear a temporary alliance is our only hope of crossing this sector of space and getting home.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Establish Communications No Message: Event Target:Undine Vanguard
- **Target "undine vanguard":**
  - Establish Communications No Message: Root
- **Create a new leader:**
  - Class: Legendary Leader
  - Species: Event Target:HumanSpecies
  - Name: Kathryn Janeway
  - Gender: Female
  - +40 Set Age
  - +1 Skill
  - Randomize Traits: **no**
  - Hide Leader: **yes**
  - **Effect:**
    - Set leader flag *"kathrynJanewayTemp"*
    - Change Leader Portrait: Kathryn Janeway
    - Recruitable: **no**
    - Remember this as target *"kathrynJanewayTemp"*

## Options (7)

1. Can the Borg be trusted Captain?
2. Can they be trusted?
3. What other choices do we have?
4. Contact the Borg.
5. Contact the Cube Owners.
6. We'll find another way home.
7. We take the long route.

## Option 1 of 7: Can the Borg be trusted Captain?

Button text key: `STH_caretaker.703.a`

### Shows if

The option is only shown if:

- Has Established Contact: Event Target:BorgCollective

### Effects

- **Response text:** The Borg serve only themselves, but we can be assured that they need our help and this alliance would be in their interests.
- *Dialog only - no gameplay effects*

## Option 2 of 7: Can they be trusted?

Button text key: `STH_caretaker.703.b`

### Shows if

The option is only shown if:

- **Not:** Has Established Contact: Event Target:BorgCollective

### Effects

- **Response text:** The Borg serve only themselves, but we can be assured that they need our help and this alliance would be in their interests.
- *Dialog only - no gameplay effects*

## Option 3 of 7: What other choices do we have?

Button text key: `STH_caretaker.703.c`

### Effects

- **Response text:** STH Caretaker.702.C.Response
- *Dialog only - no gameplay effects*

## Option 4 of 7: Contact the Borg.

Button text key: `STH_caretaker.703.d`

### Shows if

The option is only shown if:

- Has Established Contact: Event Target:BorgCollective

### Effects

- Trigger event [STH_caretaker.705](https://www.stnewhorizons.org/ai/events/STH_caretaker.705.md) after 2 days

### Triggers events

- [Contact established, with the Borg](https://www.stnewhorizons.org/ai/events/STH_caretaker.705.md) (`STH_caretaker.705`)

## Option 5 of 7: Contact the Cube Owners.

Button text key: `STH_caretaker.703.g`

### Shows if

The option is only shown if:

- **Not:** Has Established Contact: Event Target:BorgCollective

### Effects

- Trigger event [STH_caretaker.704](https://www.stnewhorizons.org/ai/events/STH_caretaker.704.md) after 1 days

### Triggers events

- [Contact established, with the Borg](https://www.stnewhorizons.org/ai/events/STH_caretaker.704.md) (`STH_caretaker.704`)

## Option 6 of 7: We'll find another way home.

Button text key: `STH_caretaker.703.e`

### Effects

- **Pick a random country:**
  - **Where:**
    - Country flag *"undine_vanguard"* is set
  - Set Ai Personality: Became The Crisis
  - Activate Crisis Progression: Nemesis Path
  - Apply modifier **"The Undine Crisis"**

## Option 7 of 7: We take the long route.

Button text key: `STH_caretaker.703.f`

### Effects

- Set country flag *"situation_voyager_long_way_home"*

### Flags set

`situation_voyager_long_way_home`

## Triggered By (1)

Events that fire this event:

- [Inbound Psysic Message](https://www.stnewhorizons.org/ai/events/STH_caretaker.702.md) (`STH_caretaker.702`) - via option 3 "Helm, get us out of here."

## Triggers (2)

Events this event fires:

- [Contact established, with the Borg](https://www.stnewhorizons.org/ai/events/STH_caretaker.704.md) (`STH_caretaker.704`) - from option 5
- [Contact established, with the Borg](https://www.stnewhorizons.org/ai/events/STH_caretaker.705.md) (`STH_caretaker.705`) - from option 4

## Event Chain

Part of a chain of 151 events linked by triggering. Chain start: [... Far as the human eye could see](https://www.stnewhorizons.org/ai/events/STH_caretaker.3.md) (`STH_caretaker.3`); this event is at depth 22.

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
- depth 18: [Endgame - The Fluidic Invasion](https://www.stnewhorizons.org/ai/events/STH_caretaker.206.md) (`STH_caretaker.206`)
- depth 19: [Voyager Destroyed](https://www.stnewhorizons.org/ai/events/STH_caretaker.708.md) (`STH_caretaker.708`)
- depth 20: [An uneasy alliance](https://www.stnewhorizons.org/ai/events/STH_caretaker.706.md) (`STH_caretaker.706`)
- depth 21: [Contact established, with the Borg](https://www.stnewhorizons.org/ai/events/STH_caretaker.705.md) (`STH_caretaker.705`)
- depth 22: [The enemy of my enemy...](https://www.stnewhorizons.org/ai/events/STH_caretaker.703.md) (`STH_caretaker.703`) <- **this event**

## Flags set by this event

`kathrynJanewayTemp`, `situation_voyager_long_way_home`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
