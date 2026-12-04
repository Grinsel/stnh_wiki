# La Sirena victorious

- **Type:** Event
- **ID:** `STH_synthetics.25`
- **Listed in:** [Events > STH_synthetics](https://www.stnewhorizons.org/ai/events/groups/sth-synthetics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_synthetics&selectedEvent=STH_synthetics.25](https://www.stnewhorizons.org/events.html?namespace=STH_synthetics&selectedEvent=STH_synthetics.25)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_synthetics` (faction: generic, category: misc, 79 events)
- **Title:** La Sirena victorious (text key `STH_synthetics.25.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_starshipExplosion` ([image](https://www.stnewhorizons.org/pictures/starshipExplosion.webp))
- **Source file:** `STH_synthetic_revolution_events.txt`

## Description

With the battle over and the Zhat Vash in retreat, the crew reflect on the seriousness of the mission, if the mysterious secretive arm of the Tal Shiar are involved then the stakes must be high. All evidence of Soji Asha's location point to the Borg Reclamation Site located within Romulan space near the planet Terix. \[synthetics_hugh.GetName\]\[synthetics_sevenofnine.GetName\] offer their services to help complete the mission claiming that the Zhat Vash have been operating secretive missions on the Borg Artifact, which has been putting the lives of the ex-Borg and scientists their at risk.

The next stop on the adventure is clear.

## Trigger Conditions

The event can only fire if:

- **The source:**
  - Country flag *"fenris_zhatvash_agents"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Target "fenris zhatvash agents":**
  - Destroy country: yes

## Options (2)

1. We must negotiate access to the Terix system.
2. Hugh to the rescue!

## Option 1 of 2: We must negotiate access to the Terix system.

Button text key: `STH_synthetics.25.a`

### Shows if

The option is only shown if:

- Country flag *"freecloudBattle_1"* is set

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_synthetics.26](https://www.stnewhorizons.org/ai/events/STH_synthetics.26.md) after 3 days
  - **Pick a random owned leader:**
    - **Where:**
      - Leader flag *"synthetics_sevenofnine"* is set
    - Exile leader as: synthetics_fenris_exile
  - **Pick a random country:**
    - **Where:**
      - Country flag *"fenris_zhatvash_agents"* is set
    - Destroy country: yes
  - **Pick a random owned fleet:**
    - **Where:**
      - Fleet flag *"freecloudBattle_fenris"* is set
    - **Kill leader:**
      - Show Notification: **no**
    - Delete Fleet: THIS
    - **The owner:**
      - Set variable *"la_sirena_crew"* = 1
      - **Add Event Chain Counter:**
        - Event Chain: Picard 1 Chain
        - Counter: Crew Recruited
        - `amount = 1`

### Triggers events

- [`STH_synthetics.26`](https://www.stnewhorizons.org/ai/events/STH_synthetics.26.md)

## Option 2 of 2: Hugh to the rescue!

Button text key: `STH_synthetics.25.b`

### Shows if

The option is only shown if:

- Country flag *"freecloudBattle_2"* is set

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_synthetics.26](https://www.stnewhorizons.org/ai/events/STH_synthetics.26.md) after 3 days
  - **Pick a random owned leader:**
    - **Where:**
      - Leader flag *"synthetics_hugh"* is set
    - Exile leader as: synthetics_fenris_exile
  - **Pick a random country:**
    - **Where:**
      - Country flag *"fenris_zhatvash_agents"* is set
    - Destroy country: yes
  - **Pick a random owned fleet:**
    - **Where:**
      - Fleet flag *"freecloudBattle_fenris"* is set
    - **Kill leader:**
      - Show Notification: **no**
    - Delete Fleet: THIS
    - **The owner:**
      - Set variable *"la_sirena_crew"* = 1
      - **Add Event Chain Counter:**
        - Event Chain: Picard 1 Chain
        - Counter: Crew Recruited
        - `amount = 1`

### Triggers events

- [`STH_synthetics.26`](https://www.stnewhorizons.org/ai/events/STH_synthetics.26.md)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_fleet_destroyed_perp`

## Triggers (1)

Events this event fires:

- [`STH_synthetics.26`](https://www.stnewhorizons.org/ai/events/STH_synthetics.26.md) - from option 1, option 2

## Event Chain

Part of a chain of 6 events linked by triggering. Chain start: [La Sirena victorious](https://www.stnewhorizons.org/ai/events/STH_synthetics.25.md) (`STH_synthetics.25`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [La Sirena victorious](https://www.stnewhorizons.org/ai/events/STH_synthetics.25.md) (`STH_synthetics.25`) <- **this event**
- depth 1: [`STH_synthetics.26`](https://www.stnewhorizons.org/ai/events/STH_synthetics.26.md)
- depth 2: [The Impossible Box](https://www.stnewhorizons.org/ai/events/STH_synthetics.28.md) (`STH_synthetics.28`)
- depth 3: [Incoming Transmission](https://www.stnewhorizons.org/ai/events/STH_synthetics.29.md) (`STH_synthetics.29`)
- depth 4: [The Impossible Box](https://www.stnewhorizons.org/ai/events/STH_synthetics.30.md) (`STH_synthetics.30`)
- depth 4: [The Impossible Box](https://www.stnewhorizons.org/ai/events/STH_synthetics.31.md) (`STH_synthetics.31`)

## Situation log event chains

This event starts, advances, checks or ends these situation-log event chains (quest entries):

### `picard_1_chain`

- **Title:** none in the data
- **Counters:** `crew_recruited` (goal 5)
- **Picture:** `sth_GFX_evt_LaSirena`
- **Source file:** `STH_picard_1_event_chains.txt`
- **Other events referring to it (8):** [A mysterious contact](https://www.stnewhorizons.org/ai/events/STH_synthetics.3.md) (`STH_synthetics.3`), [Dahj Asha Recruited](https://www.stnewhorizons.org/ai/events/STH_synthetics.6.md) (`STH_synthetics.6`), [\[admonition_scientist_exile_2.GetName\] recruited](https://www.stnewhorizons.org/ai/events/STH_synthetics.20.md) (`STH_synthetics.20`), [Soji Asha Recruited](https://www.stnewhorizons.org/ai/events/STH_synthetics.32.md) (`STH_synthetics.32`), [Broken Pieces](https://www.stnewhorizons.org/ai/events/STH_synthetics.35.md) (`STH_synthetics.35`), [Zhat Vash: Day of Annihilation](https://www.stnewhorizons.org/ai/events/STH_synthetics.41.md) (`STH_synthetics.41`), [Day of Annihilation](https://www.stnewhorizons.org/ai/events/STH_synthetics.56.md) (`STH_synthetics.56`), [The End is the Beginning](https://www.stnewhorizons.org/ai/events/STH_synthetics.103.md) (`STH_synthetics.103`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
