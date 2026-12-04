# The Sundering

- **Type:** Event
- **ID:** `STH_romulan_story.500`
- **Listed in:** [Events > STH_romulan_story](https://www.stnewhorizons.org/ai/events/groups/sth-romulan-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_romulan_story&selectedEvent=STH_romulan_story.500](https://www.stnewhorizons.org/events.html?namespace=STH_romulan_story&selectedEvent=STH_romulan_story.500)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_romulan_story` (faction: romulan, category: story, 33 events)
- **Title:** The Sundering (text key `STH_romulan_story.500.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_MirrorUniverse1` ([image](https://www.stnewhorizons.org/pictures/mirrorCrisis1.webp))
- **Source file:** `STH_romulan_story_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

The \[Root.GetName\] has entered the \[From.GetName\] system, a location that had become synonymous with dread following the Sundering with Vulcan hundreds of years prior.

While eighteen ships left Vulcan only seven found their way to Romulus with just as many being lost following the collapse of \[From.GetName\] into a blackhole as they journeyed across the system at sublight speeds.

There may be value in studying the region near the event horizon, just in case any traces of the ancient colony ships remain.

**Condition** (this text is used if):

- **Not:** Target "corillian remnant country" exists

## Description variant 2 of 2

The \[Root.GetName\] has entered the \[From.GetName\] system, a location that had become synonymous with dread following the Sundering with Vulcan hundreds of years prior.

While eighteen ships left Vulcan only seven found their way to Romulus with just as many being lost following the collapse of \[From.GetName\] into a blackhole as they journeyed across the system at sublight speeds.

There may be value in studying the region near the event horizon, just in case any traces of the ancient colony ships remain.

Disturbing the sombre mood on the \[Root.GetName\]'s bridge, sensors report the detection of a small armada of vessels. They appear to be of a configuration consistent with the Stellar Kingdom of Corill, whose population were annihilated by the \[Root.Owner.GetName\] centuries prior.

**Condition** (this text is used if):

- Target "corillian remnant country" exists
- **Target "corillian remnant country":**
  - **For any owned fleet where:**
    - **The star system:**
      - Is the same as The root scope -> The source

## Trigger Conditions

The event can only fire if:

- **The source:**
  - Star flag *"198"* is set
  - `_eridani = true`
- **The source's source:**
  - Species class is **Humanoid**
  - **Not:** Global flag *"relicsOfTheSundering"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set global flag *"relicsOfTheSundering"*
- **The source:**
  - **Random System Planet:**
    - **Where:**
      - +198 Has Carrier Flag
      - `_eridani_black_hole = true`
    - Remember this as target *"198"*
    - `_eridani_black_hole = true`

## Options (2)

1. Intriguing.
2. Battlestations!

## Option 1 of 2: Intriguing.

Button text key: `STH_romulan_story.500.a`

### Requires

The option can only be picked if:

- **Not:** Target "corillian remnant country" exists

### Shows if

The option is only shown if:

- **Not:** Target "corillian remnant country" exists

### Effects

- **The source's source:**
  - **Begin event chain:**
    - Event Chain: Relics Of The Sundering Chain
    - **Target:** this
  - **Enable special project:**
    - Name: Relics of the Sundering
    - Location: Event Target:198 Eridani Black Hole

## Option 2 of 2: Battlestations!

Button text key: `STH_romulan_story.500.b`

### Requires

The option can only be picked if:

- Target "corillian remnant country" exists
- **Target "corillian remnant country":**
  - **For any owned fleet where:**
    - **The star system:**
      - Is the same as The root scope -> The source

### Shows if

The option is only shown if:

- Target "corillian remnant country" exists
- **Target "corillian remnant country":**
  - **For any owned fleet where:**
    - **The star system:**
      - Is the same as The root scope -> The source

### Effects

- ***Behind the scenes:***
  - **The source's source:**
    - Trigger event [STH_romulan_story.501](https://www.stnewhorizons.org/ai/events/STH_romulan_story.501.md)
    - Establish Communications No Message: Event Target:Corillian Remnant Country
- **The source's source:**
  - **Begin event chain:**
    - Event Chain: Relics Of The Sundering Chain
    - **Target:** this
  - **Enable special project:**
    - Name: Relics of the Sundering
    - Location: Event Target:198 Eridani Black Hole

### Triggers events

- [Corillian Remnant](https://www.stnewhorizons.org/ai/events/STH_romulan_story.501.md) (`STH_romulan_story.501`)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_entering_system_first_time`

## Triggered By (1)

Events that fire this event:

- [`STH_first_contact.1001`](https://www.stnewhorizons.org/ai/events/STH_first_contact.1001.md) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [Corillian Remnant](https://www.stnewhorizons.org/ai/events/STH_romulan_story.501.md) (`STH_romulan_story.501`) - from option 2

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [`STH_first_contact.1001`](https://www.stnewhorizons.org/ai/events/STH_first_contact.1001.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_first_contact.1001`](https://www.stnewhorizons.org/ai/events/STH_first_contact.1001.md)
- depth 1: [The Sundering](https://www.stnewhorizons.org/ai/events/STH_romulan_story.500.md) (`STH_romulan_story.500`) <- **this event**
- depth 2: [Corillian Remnant](https://www.stnewhorizons.org/ai/events/STH_romulan_story.501.md) (`STH_romulan_story.501`)

## Situation log event chains

This event starts, advances, checks or ends these situation-log event chains (quest entries):

### `relics_of_the_sundering_chain`

- **Title:** none in the data
- **Counters:** `relics_of_the_sundering_chain_ships` (goal )
- **Picture:** `sth_GFX_evt_MirrorUniverse1`
- **Source file:** `STH_romulan_event_chains.txt`
- **Other events referring to it (16):** [Relics of the Sundering](https://www.stnewhorizons.org/ai/events/STH_romulan_story.510.md) (`STH_romulan_story.510`), [Relics of the Sundering](https://www.stnewhorizons.org/ai/events/STH_romulan_story.511.md) (`STH_romulan_story.511`), [Relics of the Sundering](https://www.stnewhorizons.org/ai/events/STH_romulan_story.512.md) (`STH_romulan_story.512`), [Relics of the Sundering](https://www.stnewhorizons.org/ai/events/STH_romulan_story.520.md) (`STH_romulan_story.520`), [Relics of the Sundering](https://www.stnewhorizons.org/ai/events/STH_romulan_story.521.md) (`STH_romulan_story.521`), [Relics of the Sundering](https://www.stnewhorizons.org/ai/events/STH_romulan_story.522.md) (`STH_romulan_story.522`), [Relics of the Sundering](https://www.stnewhorizons.org/ai/events/STH_romulan_story.530.md) (`STH_romulan_story.530`), [Relics of the Sundering](https://www.stnewhorizons.org/ai/events/STH_romulan_story.531.md) (`STH_romulan_story.531`), [Relics of the Sundering](https://www.stnewhorizons.org/ai/events/STH_romulan_story.532.md) (`STH_romulan_story.532`), [Relics of the Sundering](https://www.stnewhorizons.org/ai/events/STH_romulan_story.540.md) (`STH_romulan_story.540`), [Relics of the Sundering](https://www.stnewhorizons.org/ai/events/STH_romulan_story.541.md) (`STH_romulan_story.541`), [Relics of the Sundering](https://www.stnewhorizons.org/ai/events/STH_romulan_story.542.md) (`STH_romulan_story.542`), [Relics of the Sundering](https://www.stnewhorizons.org/ai/events/STH_romulan_story.550.md) (`STH_romulan_story.550`), [Relics of the Sundering](https://www.stnewhorizons.org/ai/events/STH_romulan_story.551.md) (`STH_romulan_story.551`), [Relics of the Sundering](https://www.stnewhorizons.org/ai/events/STH_romulan_story.552.md) (`STH_romulan_story.552`), [Relics of the Sundering](https://www.stnewhorizons.org/ai/events/STH_romulan_story.600.md) (`STH_romulan_story.600`)

## Flags set by this event

`relicsOfTheSundering`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
