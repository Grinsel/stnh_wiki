# \[rogue_agent_planet.GetName\]: Rogue Agent Sighted

- **Type:** Event
- **ID:** `preftl_espionage.1010`
- **Listed in:** [Events > preftl_espionage](https://www.stnewhorizons.org/ai/events/groups/preftl-espionage.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=preftl_espionage&selectedEvent=preftl_espionage.1010](https://www.stnewhorizons.org/events.html?namespace=preftl_espionage&selectedEvent=preftl_espionage.1010)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `preftl_espionage` (faction: generic, category: misc, 21 events)
- **Title:** \[rogue_agent_planet.GetName\]: Rogue Agent Sighted (text key `observation.3112.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:rogue_agent_planet`
- **Picture:** `GFX_evt_colony_settlement` ([image](https://www.stnewhorizons.org/pictures/colony_settlement.webp))
- **Source file:** `first_contact_dlc_espionage_events.txt`

## Description

Military Intelligence has managed to pinpoint what they believe to be the location of our rogue operative on \[rogue_agent_planet.GetName\]! Our agents are eager to dispatch our former Spymaster \[rogue_agent_spymaster.GetName\], but considering the skills \[rogue_agent_spymaster.GetHimHer\] largely demonstrated, the success of the operation is not ensured. Destroying the entire city block through limited orbital bombardment has been also been proposed as an extreme, yet extremely effective solution to terminate \[rogue_agent_spymaster.GetHimHer\].

We should strike quickly... we may never get another opportunity like this!

## Trigger Conditions

The event can only fire if:

- Target "rogue agent country" exists
- **Target "rogue agent planet":**
  - Has Observation Outpost: **yes**
- **Not:** Country flag *"observation_rogue_sighted"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"observation_rogue_sighted"*

## Options (3)

1. Remove \[rogue_agent_spymaster.GetHerHim\] discretely.
2. Bombard the city block.
3. No... too messy and too risky. Leave \[rogue_agent_spymaster.GetHimHer\] be.

## Option 1 of 3: Remove \[rogue_agent_spymaster.GetHerHim\] discretely.

Button text key: `observation.3112.a`

**Tooltip:** *Success is not ensured, but at least failure will be inconspicuous.* (key `observation.3112.a.tooltip`)

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **1:**
      - Trigger event [preftl_espionage.1021](https://www.stnewhorizons.org/ai/events/preftl_espionage.1021.md) after 5 days
    - **1:**
      - Trigger event [preftl_espionage.1023](https://www.stnewhorizons.org/ai/events/preftl_espionage.1023.md) after 5 days

### Triggers events

- [\[rogue_agent_planet.GetName\]: Agent Lost](https://www.stnewhorizons.org/ai/events/preftl_espionage.1021.md) (`preftl_espionage.1021`)
- [\[rogue_agent_planet.GetName\]: Rogue Agent Eliminated](https://www.stnewhorizons.org/ai/events/preftl_espionage.1023.md) (`preftl_espionage.1023`)

## Option 2 of 3: Bombard the city block.

Button text key: `observation.3112.b`

**Tooltip:** *Overtly effective solution, might raise suspicion.* (key `observation.3112.b.tooltip`)

### Effects

- **The source:**
  - **Enable special project:**
    - Name: Eliminate Rogue Agent
    - Location: Event Target:Rogue Agent Planet
    - Owner: Root

## Option 3 of 3: No... too messy and too risky. Leave \[rogue_agent_spymaster.GetHimHer\] be.

Button text key: `observation.3112.c`

**Tooltip:** *Our Spy Network will be dismantled.* (key `observation.3112.c.tooltip`)

### Effects

- **Target "rogue agent country":**
  - Remove country flag *"ongoing_preftl_espionage_chain"*
- **Pick a random spy network:**
  - **Where:**
    - **The owner:**
      - Is the same as The root scope
    - **Target:**
      - Is the same as Target "rogue agent country"
  - -10000 Add Spy Network Level

## Triggered By (1)

Events that fire this event:

- [Incoming Transmission](https://www.stnewhorizons.org/ai/events/preftl_espionage.1003.md) (`preftl_espionage.1003`) - via option 3 "We will hunt you down."

## Triggers (2)

Events this event fires:

- [\[rogue_agent_planet.GetName\]: Agent Lost](https://www.stnewhorizons.org/ai/events/preftl_espionage.1021.md) (`preftl_espionage.1021`) - from option 1
- [\[rogue_agent_planet.GetName\]: Rogue Agent Eliminated](https://www.stnewhorizons.org/ai/events/preftl_espionage.1023.md) (`preftl_espionage.1023`) - from option 1

## Event Chain

Part of a chain of 13 events linked by triggering. Chain start: [`preftl_espionage.2`](https://www.stnewhorizons.org/ai/events/preftl_espionage.2.md); this event is at depth 5.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`preftl_espionage.2`](https://www.stnewhorizons.org/ai/events/preftl_espionage.2.md)
- depth 1: [`preftl_espionage.1000`](https://www.stnewhorizons.org/ai/events/preftl_espionage.1000.md)
- depth 2: [\[rogue_agent_planet.GetName\]: Rogue Agent](https://www.stnewhorizons.org/ai/events/preftl_espionage.1001.md) (`preftl_espionage.1001`)
- depth 3: [\[rogue_agent_planet.GetName\]: Incoming Transmission](https://www.stnewhorizons.org/ai/events/preftl_espionage.1002.md) (`preftl_espionage.1002`)
- depth 4: [Incoming Transmission](https://www.stnewhorizons.org/ai/events/preftl_espionage.1003.md) (`preftl_espionage.1003`)
- depth 5: [\[rogue_agent_planet.GetName\]: Rogue Agent Sighted](https://www.stnewhorizons.org/ai/events/preftl_espionage.1010.md) (`preftl_espionage.1010`) <- **this event**

## Flags set by this event

`observation_rogue_sighted`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
