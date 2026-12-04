# Contact established, with the Borg

- **Type:** Event
- **ID:** `STH_caretaker.705`
- **Listed in:** [Events > STH_caretaker](https://www.stnewhorizons.org/ai/events/groups/sth-caretaker.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_caretaker&selectedEvent=STH_caretaker.705](https://www.stnewhorizons.org/events.html?namespace=STH_caretaker&selectedEvent=STH_caretaker.705)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_caretaker` (faction: generic, category: misc, 137 events)
- **Title:** Contact established, with the Borg (text key `STH_caretaker.705.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `borg_room` ([image](https://www.stnewhorizons.org/pictures/borg_room.webp))
- **Source file:** `STH_caretaker_events.txt`

## Description

Species 5618, your communication methods are primitive, we have assigned this Borg Drone, designation Seven of Nine, Tertiary Adjunct of Unimatrix 01.

We fail to see how you could be of assistance, your vessel will be assimilated and your knowledge will then aid the collective. Cooperation is irrelevant when assimilation brings us closer to our goals.

The threat from Species 8472 must be contained, they seek the destruction of all life deemed inferior and our attempts to bring them closer to perfection have all failed, the Collective is under threat.. research methods continue to elude us.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"the_borg_collective"* is set
  - **Create a new leader:**
    - Class: Scientist
    - Species: Event Target:BorgSpecies
    - Name: Seven Of Nine
    - Gender: Female
    - +28 Set Age
    - +4 Skill
    - **Traits:**
      - Trait: Assimilated
    - **Effect:**
      - Recruitable: **yes**
      - Set leader flag *"borg_seven_of_nine"*
      - Remember this as target *"borg_seven_of_nine"*
      - Change Leader Portrait: CharSevenofNine Borg

## Options (4)

1. Assimilation is not an option.
2. Innovation is our specialty.
3. We offer you all our resources.
4. We will assist.

## Option 1 of 4: Assimilation is not an option.

Button text key: `STH_caretaker.705.a`

### Effects

- **Response text:** Perhaps an alternative solution is required on this occassion.
- *Dialog only - no gameplay effects*

## Option 2 of 4: Innovation is our specialty.

Button text key: `STH_caretaker.705.b`

### Effects

- **Response text:** Our knowledge of your species does confirm this view. It will one day serve the Collective.
- *Dialog only - no gameplay effects*

## Option 3 of 4: We offer you all our resources.

Button text key: `STH_caretaker.705.c`

### Requires

The option can only be picked if:

- Has Energy Credits: Amount: more than 499
- Has Influence: Amount: more than 299

### Effects

- **Response text:** Cooperation is... necessary. This unit will transfer to your ship to assist.
- Gain Energy Credits -500, Influence -300
- Set country flag *"voyager_scorpion_high"*
- Trigger event [STH_caretaker.706](https://www.stnewhorizons.org/ai/events/STH_caretaker.706.md) after 1 days

### Triggers events

- [An uneasy alliance](https://www.stnewhorizons.org/ai/events/STH_caretaker.706.md) (`STH_caretaker.706`)

### Flags set

`voyager_scorpion_high`

## Option 4 of 4: We will assist.

Button text key: `STH_caretaker.705.d`

### Effects

- **Response text:** Cooperation is... necessary. This unit will transfer to your ship to assist.
- Set country flag *"voyager_scorpion_low"*
- Trigger event [STH_caretaker.706](https://www.stnewhorizons.org/ai/events/STH_caretaker.706.md) after 1 days

### Triggers events

- [An uneasy alliance](https://www.stnewhorizons.org/ai/events/STH_caretaker.706.md) (`STH_caretaker.706`)

### Flags set

`voyager_scorpion_low`

## Triggered By (2)

Events that fire this event:

- [The enemy of my enemy...](https://www.stnewhorizons.org/ai/events/STH_caretaker.703.md) (`STH_caretaker.703`) - via option 4 "Contact the Borg."
- [Contact established, with the Borg](https://www.stnewhorizons.org/ai/events/STH_caretaker.704.md) (`STH_caretaker.704`) - via option 3 "Last chance, let's work together!"

## Triggers (1)

Events this event fires:

- [An uneasy alliance](https://www.stnewhorizons.org/ai/events/STH_caretaker.706.md) (`STH_caretaker.706`) - from option 3, option 4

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
- depth 18: [Endgame - The Fluidic Invasion](https://www.stnewhorizons.org/ai/events/STH_caretaker.206.md) (`STH_caretaker.206`)
- depth 19: [Voyager Destroyed](https://www.stnewhorizons.org/ai/events/STH_caretaker.708.md) (`STH_caretaker.708`)
- depth 20: [An uneasy alliance](https://www.stnewhorizons.org/ai/events/STH_caretaker.706.md) (`STH_caretaker.706`)
- depth 21: [Contact established, with the Borg](https://www.stnewhorizons.org/ai/events/STH_caretaker.705.md) (`STH_caretaker.705`) <- **this event**

## Flags set by this event

`borg_seven_of_nine`, `voyager_scorpion_high`, `voyager_scorpion_low`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
