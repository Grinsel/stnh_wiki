# The Klingon Empire

- **Type:** Event
- **ID:** `STH_qpedia.50`
- **Listed in:** [Events > STH_qpedia](https://www.stnewhorizons.org/ai/events/groups/sth-qpedia.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_qpedia&selectedEvent=STH_qpedia.50](https://www.stnewhorizons.org/events.html?namespace=STH_qpedia&selectedEvent=STH_qpedia.50)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_qpedia` (faction: q, category: misc, 15 events)
- **Title:** The Klingon Empire (text key `STH_qpedia.50.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `q_room` ([image](https://www.stnewhorizons.org/pictures/q_room.webp))
- **Source file:** `STH_q_guide.txt`

## Description

Well glory to you and to your tiny house and all that other Klingon nonsense. What do you wish to know more about?

## Trigger Conditions

The event can only fire if:

- Is Multiplayer: **no**
- Is player-controlled

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Is AI-controlled
  - Set country flag *"q_start_dummy"*
  - **Create a new leader:**
    - Class: Official
    - Species: Event Target:HumanSpecies
    - Name: Q
    - Gender: Male
    - +55 Set Age
    - +1 Skill
    - **Traits:**
      - Trait: Intellectual
    - **Effect:**
      - Change Leader Portrait: CharQ
      - Set leader flag *"fixPortrait"*
      - Set leader flag *"the_q"*
  - **The newly created leader:**
    - Remember this as target *"the_q"*

## Options (3)

1. Great Houses.
2. The High Council.
3. Back.

## Option 1 of 3: Great Houses.

Button text key: `STH_qpedia.50.a`

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** The Great Houses act as semi-independent subjects. They can be a source of great strength to a savvy ruler who knows how to manage them. They all want the same thing, honour, favor, and governorship over the empire's worlds. Provide, and their fleets will grow, and your enemies will worry. Withhold, and you may suffer rebellion. You can interact with them via the contacts window or select their flag from the fleets or planets UI. New factions represent the Noble Houses of the empire, these Houses are not as powerful as the Great Houses but can be promoted, which can upset the status quo!

## Option 2 of 3: The High Council.

Button text key: `STH_qpedia.50.b`

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** Every few years, the Klingon High Council will convene to decide important matters of state. Well, in between the drunken fighting and singing that is. The next Chancellor can be nominated here, and feuds between the Great Houses can be ended. Resources can also be contributed and withdrawn from the militias each Great House maintains.

## Option 3 of 3: Back.

Button text key: `STH_qpedia.1.z`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_qpedia.1](https://www.stnewhorizons.org/ai/events/STH_qpedia.1.md)

### Triggers events

- [The Q Continuum](https://www.stnewhorizons.org/ai/events/STH_qpedia.1.md) (`STH_qpedia.1`)

## After Effects

Executed after the player has picked an option (whichever it is):

- **Pick a random country:**
  - **Where:**
    - Country flag *"q_start_dummy"* is set
  - **Pick a random owned leader:**
    - **Where:**
      - Leader flag *"the_q"* is set
    - **Kill leader:**
      - Show Notification: **no**
  - Remove country flag *"q_start_dummy"*

## Triggered By (1)

Events that fire this event:

- [The Q Continuum](https://www.stnewhorizons.org/ai/events/STH_qpedia.1.md) (`STH_qpedia.1`) - via option 4 "The Klingon Empire."

## Triggers (1)

Events this event fires:

- [The Q Continuum](https://www.stnewhorizons.org/ai/events/STH_qpedia.1.md) (`STH_qpedia.1`) - from option 3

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
- depth 7: [Advanced Starship Design Bureau](https://www.stnewhorizons.org/ai/events/STH_shipyards.10.md) (`STH_shipyards.10`)
- depth 8: [Advance Diplomacy Menu](https://www.stnewhorizons.org/ai/events/STH_policy.999.md) (`STH_policy.999`)
- depth 9: [The Q Continuum](https://www.stnewhorizons.org/ai/events/STH_qpedia.1.md) (`STH_qpedia.1`)
- depth 10: [The Klingon Empire](https://www.stnewhorizons.org/ai/events/STH_qpedia.50.md) (`STH_qpedia.50`) <- **this event**

## Flags set by this event

`fixPortrait`, `q_start_dummy`, `the_q`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
