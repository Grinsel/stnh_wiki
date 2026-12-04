# The Borg Collective

- **Type:** Event
- **ID:** `STH_qpedia.100`
- **Listed in:** [Events > STH_qpedia](https://www.stnewhorizons.org/ai/events/groups/sth-qpedia.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_qpedia&selectedEvent=STH_qpedia.100](https://www.stnewhorizons.org/events.html?namespace=STH_qpedia&selectedEvent=STH_qpedia.100)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_qpedia` (faction: q, category: misc, 15 events)
- **Title:** The Borg Collective (text key `STH_qpedia.100.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `q_room` ([image](https://www.stnewhorizons.org/pictures/q_room.webp))
- **Source file:** `STH_q_guide.txt`

## Description

Perfection. So close yet still so very very far for you. Take it from someone who knows. Now with what knowledge would you wish to improve yourself today?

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

## Options (6)

1. Borg Assimilation.
2. Borg Assimilation Defense.
3. Borg Adaption.
4. Colony Harvest.
5. Transwarp conduit and Transwarp Aperture Hub.
6. Back.

## Option 1 of 6: Borg Assimilation.

Button text key: `STH_qpedia.100.a`

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** The Borg can declare their intent to assimilate their neighbours, victory forces the loser to submit to the Borg, who will eventually assimilate their culture and make them adapt to service the Collective. The AI Borg will operate a sleep cycle and will often ignore empires that are less technologically advance than themselves.

## Option 2 of 6: Borg Assimilation Defense.

Button text key: `STH_qpedia.100.b`

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** Any neighbour of the Borg or allied empire who neighbours the Borg may declare a defensive war on the Collective. Also you can declare war on the Borg if they have used their colony scoop against you... those devious cyborgs.

## Option 3 of 6: Borg Adaption.

Button text key: `STH_qpedia.100.c`

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** The Borg fleets in battle will slowly adapt to the weapons they face reducing the damage enemy weapons inflict upon them until finally when fully adapted taking no damage from them at all. When Borg fleets are not in battle this adaptation level drops slowly. The enemies of the Borg can use special anti-Borg edicts such as Anti-Borg Frequency Remodulators or Anti-Borg Tactical Innovations to either slow down this adaption or reduce the time Borg stay adapted against their weapons. On the other hand the Borg also have a tradition tree called Adaptability that gives them bonuses to various aspects of adaptation.

## Option 4 of 6: Colony Harvest.

Button text key: `STH_qpedia.100.d`

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** To unlock the Colony harvest espionage operation you need to first adopt the Harvesting tradition tree which then makes it possible to harvest colonies from 1 pop to 15 pops. And once you have done the Hyper-Compression Patter buffers tradition the limit rises to colonies from 1 to 30 pops. However you cannot harvest anyone's homeworld or Undine colonies. Also no war or truce is allowed with the target empire when trying to harvest.

## Option 5 of 6: Transwarp conduit and Transwarp Aperture Hub.

Button text key: `STH_qpedia.100.e`

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** Transwarp conduits allow ships to move between two built conduit entries (Transwarp conduit megastructures) at a very rapid rate. Initially these conduits are only available for Borg fleets to enter, but fighting against the Borg may yield the technology for other empires to also take advantage of them. The Transwarp Aparture Hub functions like regular Stellaris Quantum Catapult megastructure moving your fleet close to the set destination within the catapults range. To use the Aparture you need to have a fleet in the same system as it and then choose the Catapult-fleet option from the fleet UI.

## Option 6 of 6: Back.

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

- [The Q Continuum](https://www.stnewhorizons.org/ai/events/STH_qpedia.1.md) (`STH_qpedia.1`) - via option 6 "The Borg Collective."

## Triggers (1)

Events this event fires:

- [The Q Continuum](https://www.stnewhorizons.org/ai/events/STH_qpedia.1.md) (`STH_qpedia.1`) - from option 6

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
- depth 10: [The Borg Collective](https://www.stnewhorizons.org/ai/events/STH_qpedia.100.md) (`STH_qpedia.100`) <- **this event**

## Flags set by this event

`fixPortrait`, `q_start_dummy`, `the_q`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
