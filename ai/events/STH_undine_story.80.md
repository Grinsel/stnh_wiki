# STH_undine_story.80

- **Type:** Event
- **ID:** `STH_undine_story.80`
- **Listed in:** [Events > STH_undine_story](https://www.stnewhorizons.org/ai/events/groups/sth-undine-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_undine_story&selectedEvent=STH_undine_story.80](https://www.stnewhorizons.org/events.html?namespace=STH_undine_story&selectedEvent=STH_undine_story.80)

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

- Country flag *"the_borg_collective"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Create Borg Fluidic Invasion Country: **yes**
- **Pick a random country:**
  - **Where:**
    - Country flag *"undine_vanguard"* is set
  - Remember this globally as target *"borg_fluidic_target_invasion"*
  - **The capital planet:**
    - **The planet:**
      - Set Carrier Flag: Borg Fluidic Target Planet
    - Remember this globally as target *"borg_fluidic_target_planet"*
- **Random Galaxy Planet:**
  - **Where:**
    - Is Within Borders Of: Event Target:Borg Fluidic Target Invasion
    - Is not a colony
    - Is not the capital
    - **Distance:**
      - Source: Event Target:Borg Fluidic Target Planet
      - +2 Min Jumps
      - +6 Max Jumps
  - Remember this globally as target *"borg_fluidic_invasion_destination"*
- **If the following is true:**
  - **Not:** Target "borg fluidic invasion destination" exists
- **Then do:**
  - **Random Galaxy Planet:**
    - **Where:**
      - Is not the capital
      - **The star system:**
        - Star flag *"fluidic_breach_1"* is set
    - Remember this globally as target *"borg_fluidic_invasion_destination"*
- Trigger event [STH_undine_story.81](https://www.stnewhorizons.org/ai/events/STH_undine_story.81.md) after 30 days

## Triggered By (2)

Events that fire this event:

- [Fluidic Rift Detected](https://www.stnewhorizons.org/ai/events/STH_undine_story.50.md) (`STH_undine_story.50`) - via option 1 "Dispatch a bioship."
- [Fluidic Rift Detected](https://www.stnewhorizons.org/ai/events/STH_undine_story.3001.md) (`STH_undine_story.3001`) - via option 1 "Dispatch a bioship."

## Triggers (1)

Events this event fires:

- [New Assimilation Target](https://www.stnewhorizons.org/ai/events/STH_undine_story.81.md) (`STH_undine_story.81`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 8 events linked by triggering. Chain start: [Strange readings detected](https://www.stnewhorizons.org/ai/events/STH_undine_story.999.md) (`STH_undine_story.999`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Strange readings detected](https://www.stnewhorizons.org/ai/events/STH_undine_story.999.md) (`STH_undine_story.999`)
- depth 1: [Fluidic Rift Detected](https://www.stnewhorizons.org/ai/events/STH_undine_story.50.md) (`STH_undine_story.50`)
- depth 2: [`STH_undine_story.80`](https://www.stnewhorizons.org/ai/events/STH_undine_story.80.md) <- **this event**
- depth 3: [New Assimilation Target](https://www.stnewhorizons.org/ai/events/STH_undine_story.81.md) (`STH_undine_story.81`)
- depth 4: [Invasion Fleet Detected](https://www.stnewhorizons.org/ai/events/STH_undine_story.82.md) (`STH_undine_story.82`)
- depth 4: [`STH_undine_story.83`](https://www.stnewhorizons.org/ai/events/STH_undine_story.83.md)
- depth 3: [Fluidic Rift Detected](https://www.stnewhorizons.org/ai/events/STH_undine_story.3001.md) (`STH_undine_story.3001`)
- depth 5: [`STH_undine_story.84`](https://www.stnewhorizons.org/ai/events/STH_undine_story.84.md)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
