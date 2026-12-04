# How do Casus Belli Work?

- **Type:** Event
- **ID:** `STH_qpedia.71`
- **Listed in:** [Events > STH_qpedia](https://www.stnewhorizons.org/ai/events/groups/sth-qpedia.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_qpedia&selectedEvent=STH_qpedia.71](https://www.stnewhorizons.org/events.html?namespace=STH_qpedia&selectedEvent=STH_qpedia.71)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_qpedia` (faction: q, category: misc, 15 events)
- **Title:** How do Casus Belli Work? (text key `STH_qpedia.71.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `q_room` ([image](https://www.stnewhorizons.org/pictures/q_room.webp))
- **Source file:** `STH_q_guide.txt`

## Description

This section of the Q-pedia list the requirement for each Casus Belli in STNH.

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

## Options (8)

1. Claim.
2. Subjugation.
3. Ideology.
4. Despoliation.
5. Borg Assimilation.
6. Borg Assimilation Defense
7. Ally Defence.
8. Back.

## Option 1 of 8: Claim.

Button text key: `STH_qpedia.71.a`

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** With enough influence you can claim another empires systems and declare war to win ownership of said system.

## Option 2 of 8: Subjugation.

Button text key: `STH_qpedia.71.b`

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** Can be declared by all normal countries with unrestricted wars or ideological wars policy. Forces an empire that you have tried to subjugate diplomatically to become your subject. When playing as the Dominion victory forces them to become Dominion Member states.

## Option 3 of 8: Ideology.

Button text key: `STH_qpedia.71.c`

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** Forces your ideology onto another empire, can be used by all normal countries with has unrestricted wars or ideological wars policy and not gestalt consciousness. Cannot be declared on an empire with the same ideology as you... for obvious reasons.

## Option 4 of 8: Despoliation.

Button text key: `STH_qpedia.71.d`

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** May only be used by a barbaric society or one with the barbaric despoilers civic.

## Option 5 of 8: Borg Assimilation.

Button text key: `STH_qpedia.71.e`

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** The Borg can declare their intent to assimilate their neighbours, victory forces the loser to submit to the Borg, who will eventually assimilate their culture and make them adapt to service the Collective. The AI Borg will operate a sleep cycle and will often ignore empires that are less technologically advance than themselves.

## Option 6 of 8: Borg Assimilation Defense

Button text key: `STH_qpedia.71.f`

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** Any neighbour of the Borg or allied empire who neighbours the Borg may declare a defensive war on the Collective. Also you can declare war on the Borg if they have used their colony scoop against you... those devious cyborgs.

## Option 7 of 8: Ally Defence.

Button text key: `STH_qpedia.71.g`

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** You can declare war on any target that is at war with any of your allies, countries you are guaranteeing or associate empires.

## Option 8 of 8: Back.

Button text key: `STH_qpedia.1.z`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_qpedia.70](https://www.stnewhorizons.org/ai/events/STH_qpedia.70.md)

### Triggers events

- [War! What is it good for?](https://www.stnewhorizons.org/ai/events/STH_qpedia.70.md) (`STH_qpedia.70`)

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

- [War! What is it good for?](https://www.stnewhorizons.org/ai/events/STH_qpedia.70.md) (`STH_qpedia.70`) - via option 1 "How do Casus Belli Work?"

## Triggers (1)

Events this event fires:

- [War! What is it good for?](https://www.stnewhorizons.org/ai/events/STH_qpedia.70.md) (`STH_qpedia.70`) - from option 8

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 11.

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
- depth 10: [War! What is it good for?](https://www.stnewhorizons.org/ai/events/STH_qpedia.70.md) (`STH_qpedia.70`)
- depth 11: [How do Casus Belli Work?](https://www.stnewhorizons.org/ai/events/STH_qpedia.71.md) (`STH_qpedia.71`) <- **this event**

## Flags set by this event

`fixPortrait`, `q_start_dummy`, `the_q`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
