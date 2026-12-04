# STH_undine_story.32

- **Type:** Event
- **ID:** `STH_undine_story.32`
- **Listed in:** [Events > STH_undine_story](https://www.stnewhorizons.org/ai/events/groups/sth-undine-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_undine_story&selectedEvent=STH_undine_story.32](https://www.stnewhorizons.org/events.html?namespace=STH_undine_story&selectedEvent=STH_undine_story.32)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_undine_story` (faction: species_8472, category: story, 66 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_undine_story_events.txt`

## Trigger Conditions

The event can only fire if:

- Is player-controlled
- Country flag *"undine_vanguard"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random system:**
  - **Where:**
    - Star flag *"fluidic_space"* is set
    - Is owned by Target "undine vanguard"
    - **Not:** Star flag *"fluidic_space_home"* is set
  - Remember this as target *"invasion_target_1"*
- **Pick a random system:**
  - **Where:**
    - Star flag *"fluidic_space"* is set
    - Is owned by Target "undine vanguard"
    - **Not:** Star flag *"fluidic_space_home"* is set
    - **Not all of these:**
      - Target "invasion target 1" exists
      - Is the same as Target "invasion target 1"
  - Remember this as target *"invasion_target_2"*
- **Pick a random system:**
  - **Where:**
    - Star flag *"fluidic_space"* is set
    - Is owned by Target "undine vanguard"
    - **Not:** Star flag *"fluidic_space_home"* is set
    - **Not all of these:**
      - Target "invasion target 1" exists
      - Is the same as Target "invasion target 1"
    - **Not all of these:**
      - Target "invasion target 2" exists
      - Is the same as Target "invasion target 2"
  - Remember this as target *"invasion_target_3"*
- **Pick a random system:**
  - **Where:**
    - Star flag *"fluidic_space"* is set
    - Is owned by Target "undine vanguard"
    - **Not:** Star flag *"fluidic_space_home"* is set
    - **Not all of these:**
      - Target "invasion target 1" exists
      - Is the same as Target "invasion target 1"
    - **Not all of these:**
      - Target "invasion target 2" exists
      - Is the same as Target "invasion target 2"
    - **Not all of these:**
      - Target "invasion target 3" exists
      - Is the same as Target "invasion target 3"
  - Remember this as target *"invasion_target_4"*
- Spawn Andine Attack Fleet: **yes**
- **The newly created fleet:**
  - Set Location: Event Target:Invasion Target 1
- Spawn Andine Attack Fleet: **yes**
- **The newly created fleet:**
  - Set Location: Event Target:Invasion Target 2
- Spawn Andine Attack Fleet: **yes**
- **The newly created fleet:**
  - Set Location: Event Target:Invasion Target 3
- Spawn Andine Attack Fleet: **yes**
- **The newly created fleet:**
  - Set Location: Event Target:Invasion Target 4
- **Pick a random country:**
  - **Where:**
    - Country flag *"andine_illuminatus"* is set
  - **Give Technology:**
    - Tech: Undine Planet Killer
    - Message: **no**
  - **Give Technology:**
    - Tech: Planet Ravager
    - Message: **no**
- Set country flag *"undine_civil_war"*
- **Declare War:**
  - **Target:** event_target:undine_rebels
  - Attacker War Goal: Wg Civil War Undine

## Triggered By (1)

Events that fire this event:

- [Under Attack!](https://www.stnewhorizons.org/ai/events/STH_undine_story.31.md) (`STH_undine_story.31`) - via option 1 "Prepare our defences."

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [Ancient Undine Temple](https://www.stnewhorizons.org/ai/events/STH_undine_story.20.md) (`STH_undine_story.20`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Ancient Undine Temple](https://www.stnewhorizons.org/ai/events/STH_undine_story.20.md) (`STH_undine_story.20`)
- depth 1: [Under Attack!](https://www.stnewhorizons.org/ai/events/STH_undine_story.31.md) (`STH_undine_story.31`)
- depth 2: [`STH_undine_story.32`](https://www.stnewhorizons.org/ai/events/STH_undine_story.32.md) <- **this event**
- depth 2: [Incoming message](https://www.stnewhorizons.org/ai/events/STH_undine_story.22.md) (`STH_undine_story.22`)
- depth 3: [Andine homeworld located](https://www.stnewhorizons.org/ai/events/STH_undine_story.21.md) (`STH_undine_story.21`)
- depth 3: [Undine Civil War](https://www.stnewhorizons.org/ai/events/STH_undine_story.23.md) (`STH_undine_story.23`)
- depth 3: [No information found](https://www.stnewhorizons.org/ai/events/STH_undine_story.30.md) (`STH_undine_story.30`)

## Flags set by this event

`undine_civil_war`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
