# Incoming Transmission

- **Type:** Event
- **ID:** `observation.104`
- **Listed in:** [Events > observation](https://www.stnewhorizons.org/ai/events/groups/observation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=observation&selectedEvent=observation.104](https://www.stnewhorizons.org/events.html?namespace=observation&selectedEvent=observation.104)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `observation` (faction: generic, category: misc, 105 events)
- **Title:** Incoming Transmission (text key `TRANSMISSION`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `earth_room` ([image](https://www.stnewhorizons.org/pictures/earth_room.webp))
- **Source file:** `observation_events.txt`

## Description

Greetings, friends. It has been some time.

Firstly, I want to apologize for all the effort you've put into looking for me. My disappearance on \[pre_ftl_planet.GetName\] was entirely intentional.

The \[GetPreFTLLowerPlural\] here have come to see me as something of a god... and why shouldn't they? After much deliberation, I have decided to bring true civilization to these \[GetPreFTLLowerPlural\].

## Trigger Conditions

The event can only fire if:

- **Target "pre ftl planet":**
  - Has Carrier Flag: Cult Reported
  - **The owner:**
    - Is Regular Pre Ftl: **yes**
  - Has Observation Outpost: **yes**
  - **Observation Outpost Owner:**
    - Country flag *"missing_scientist_chain"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Target "pre ftl planet":**
  - Remove planet flag *"cult_reported"*
  - Set Carrier Flag: Scientist Revealed
  - **Observation Outpost Owner:**
    - Trigger event [observation.105](https://www.stnewhorizons.org/ai/events/observation.105.md) after 900 days (random delay up to 1800 days)

## Options (4)

1. What has gotten into you?!
2. You will report for immediate extraction!
3. You're insane.
4. Goodbye.

## Option 1 of 4: What has gotten into you?!

Button text key: `observation.104.a`

### Effects

- **Response text:** I was tired. Tired of short-sighted ethical constraints, tired of the ridicule I suffered at the hands of my peers. Most of all, I was tired of 'passive' observation. What nonsense! It is our DUTY to interfere with \[GetPreFTLLower\] cultures - to guide and shape them along a path of our choosing. Observing quietly from the sidelines is just a shameful way of skirting responsibility.
- *Dialog only - no gameplay effects*

## Option 2 of 4: You will report for immediate extraction!

Button text key: `observation.104.b`

### Effects

- **Response text:** It is too late for that, I'm afraid. I am done taking orders from those beneath my station. My intellect was at your disposal, but you chose to squander it. Here I am treated with the respect I deserve. This is my home now. With my knowledge and the technical schematics I brought with me, I will jump-start this culture and usher in a golden age.
- *Dialog only - no gameplay effects*

## Option 3 of 4: You're insane.

Button text key: `observation.104.c`

### Effects

- **Response text:** On the contrary! I have never been more lucid! The death of the \[Root.GetName\] is inevitable. You'd have to be blind not to see the signs. Oh, it may take anything from a decade to a century, but your downfall will come. After you have finished destroying yourselves with inaction, the galaxy will belong to vibrant young cultures such as the one I am in the process of building. There is little more to say. I bid you farewell.
- *Dialog only - no gameplay effects*

## Option 4 of 4: Goodbye.

Button text key: `GOODBYE`

## Triggered By (1)

Events that fire this event:

- [Strange Reports from \[pre_ftl_planet.GetName\]](https://www.stnewhorizons.org/ai/events/observation.103.md) (`observation.103`) - via option 1 "Curious."

## Triggers (1)

Events this event fires:

- [Rogue Scientist Consolidates Power](https://www.stnewhorizons.org/ai/events/observation.105.md) (`observation.105`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 6 events linked by triggering. Chain start: [`observation.100`](https://www.stnewhorizons.org/ai/events/observation.100.md); this event is at depth 3.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`observation.100`](https://www.stnewhorizons.org/ai/events/observation.100.md)
- depth 1: [Missing Scientist](https://www.stnewhorizons.org/ai/events/observation.101.md) (`observation.101`)
- depth 2: [Scientist Found Dead](https://www.stnewhorizons.org/ai/events/observation.102.md) (`observation.102`)
- depth 2: [Strange Reports from \[pre_ftl_planet.GetName\]](https://www.stnewhorizons.org/ai/events/observation.103.md) (`observation.103`)
- depth 3: [Incoming Transmission](https://www.stnewhorizons.org/ai/events/observation.104.md) (`observation.104`) <- **this event**
- depth 4: [Rogue Scientist Consolidates Power](https://www.stnewhorizons.org/ai/events/observation.105.md) (`observation.105`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
