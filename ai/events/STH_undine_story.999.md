# Strange readings detected

- **Type:** Event
- **ID:** `STH_undine_story.999`
- **Listed in:** [Events > STH_undine_story](https://www.stnewhorizons.org/ai/events/groups/sth-undine-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_undine_story&selectedEvent=STH_undine_story.999](https://www.stnewhorizons.org/events.html?namespace=STH_undine_story&selectedEvent=STH_undine_story.999)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_undine_story` (faction: species_8472, category: story, 66 events)
- **Title:** Strange readings detected (text key `STH_undine_story.999.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_undinePlanetKiller` ([image](https://www.stnewhorizons.org/pictures/undinePlanetKiller.webp))
- **Source file:** `STH_undine_story_events.txt`

## Description

Our scientists have picked up a number of strange readings within the fabric of our Fluidic Space, our experts believe that it could be signs of a vessel or vessels attempting to breach the Fluidic barrier and breach our domain.

This could be an early warning for a pending invasion from beyond our space. Our military war chiefs recommend that we prepare for an invasion, whilst many of our non combatants feel this is an overreaction.

## Trigger Conditions

The event can only fire if:

- Country flag *"undine_vanguard"* is set
- Is player-controlled
- **Any one of:**
  - **All of:**
    - Is Multiplayer: **yes**
    - Years passed: at least 25
  - **All of:**
    - Years passed: at least 50
    - Is Multiplayer: **no**
- **For any country where:**
  - Country flag *"the_borg_collective"* is set

## Options (1)

1. This could be a concern.

## Option 1 of 1: This could be a concern.

Button text key: `STH_undine_story.999.a`

### Effects

- Set country flag *"borg_fluidic_war_started"*
- Trigger event [STH_undine_story.50](https://www.stnewhorizons.org/ai/events/STH_undine_story.50.md) after 360 days (random delay up to 100 days)

### Triggers events

- [Fluidic Rift Detected](https://www.stnewhorizons.org/ai/events/STH_undine_story.50.md) (`STH_undine_story.50`)

### Flags set

`borg_fluidic_war_started`

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_yearly_pulse_country`

## Triggers (1)

Events this event fires:

- [Fluidic Rift Detected](https://www.stnewhorizons.org/ai/events/STH_undine_story.50.md) (`STH_undine_story.50`) - from option 1

## Event Chain

Part of a chain of 8 events linked by triggering. Chain start: [Strange readings detected](https://www.stnewhorizons.org/ai/events/STH_undine_story.999.md) (`STH_undine_story.999`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Strange readings detected](https://www.stnewhorizons.org/ai/events/STH_undine_story.999.md) (`STH_undine_story.999`) <- **this event**
- depth 1: [Fluidic Rift Detected](https://www.stnewhorizons.org/ai/events/STH_undine_story.50.md) (`STH_undine_story.50`)
- depth 2: [`STH_undine_story.80`](https://www.stnewhorizons.org/ai/events/STH_undine_story.80.md)
- depth 3: [New Assimilation Target](https://www.stnewhorizons.org/ai/events/STH_undine_story.81.md) (`STH_undine_story.81`)
- depth 4: [Invasion Fleet Detected](https://www.stnewhorizons.org/ai/events/STH_undine_story.82.md) (`STH_undine_story.82`)
- depth 4: [`STH_undine_story.83`](https://www.stnewhorizons.org/ai/events/STH_undine_story.83.md)
- depth 3: [Fluidic Rift Detected](https://www.stnewhorizons.org/ai/events/STH_undine_story.3001.md) (`STH_undine_story.3001`)
- depth 5: [`STH_undine_story.84`](https://www.stnewhorizons.org/ai/events/STH_undine_story.84.md)

## Flags set by this event

`borg_fluidic_war_started`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
