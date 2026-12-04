# The Genesis Project

- **Type:** Event
- **ID:** `STH_federation_story.901`
- **Listed in:** [Events > STH_federation_story](https://www.stnewhorizons.org/ai/events/groups/sth-federation-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.901](https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.901)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_federation_story` (faction: federation, category: story, 217 events)
- **Title:** The Genesis Project (text key `STH_federation_story.901.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_nebula1` ([image](https://www.stnewhorizons.org/pictures/nebula1.webp))
- **Source file:** `STH_federation_story_events.txt`

## Description

We have been contacted by the project manager of the top secret Genesis Project located close to the Mutara Nebula, they are requesting \[root.GetName\] assistance with their project. Due to the security clearance levels the project leads are not at liberty to explain why, but they require us to complete a detailed scan and investigation of planet \[wok_planet.GetName\] to ensure that their initial scans are correct and that there is no life present on the planet.

## Trigger Conditions

The event can only fire if:

- Has researched **Field Refits**
- Country flag *"united_federation_of_planets"* is set
- Years passed: at least 123
- Is Tng Era: **no**
- Is player-controlled

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - **For any owned planet where:**
    - Has Carrier Flag: Ceti Alpha V
- **Then do:**
  - Set country flag *"wok_ceti_alpha"*
  - **Pick a random owned planet:**
    - **Where:**
      - **The planet:**
        - Has Carrier Flag: Ceti Alpha V
    - Remember this as target *"ceti_alpha_v"*
    - Remember this as target *"wok_planet"*
- **Otherwise:**
  - **Pick a random owned planet:**
    - **Where:**
      - **The planet:**
        - Has Carrier Flag: Genesis Planet
    - Remember this as target *"genesis_planet"*
    - Remember this as target *"wok_planet"*
  - Set country flag *"wok_genesis_planet"*

## Options (2)

1. Send a Ship.
2. Send a Ship.

## Option 1 of 2: Send a Ship.

Button text key: `STH_federation_story.901.a`

### Shows if

The option is only shown if:

- Country flag *"wok_ceti_alpha"* is set

### Effects

- **Enable special project:**
  - Name: Planetary Investigation
  - Location: Event Target:Ceti Alpha V

## Option 2 of 2: Send a Ship.

Button text key: `STH_federation_story.901.a`

### Shows if

The option is only shown if:

- Country flag *"wok_genesis_planet"* is set

### Effects

- **Enable special project:**
  - Name: Planetary Investigation
  - Location: Event Target:Genesis Planet

## Triggered By (1)

Events that fire this event:

- [`STH_federation_story.900`](https://www.stnewhorizons.org/ai/events/STH_federation_story.900.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [`STH_federation_story.900`](https://www.stnewhorizons.org/ai/events/STH_federation_story.900.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_federation_story.900`](https://www.stnewhorizons.org/ai/events/STH_federation_story.900.md)
- depth 1: [The Genesis Project](https://www.stnewhorizons.org/ai/events/STH_federation_story.901.md) (`STH_federation_story.901`) <- **this event**
- depth 1: [The Genesis Project](https://www.stnewhorizons.org/ai/events/STH_federation_story.902.md) (`STH_federation_story.902`)
- depth 1: [SOS Call Received](https://www.stnewhorizons.org/ai/events/STH_federation_story.905.md) (`STH_federation_story.905`)

## Flags set by this event

`wok_ceti_alpha`, `wok_genesis_planet`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
