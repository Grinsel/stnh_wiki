# The Genesis Project

- **Type:** Event
- **ID:** `STH_federation_story.902`
- **Listed in:** [Events > STH_federation_story](https://www.stnewhorizons.org/ai/events/groups/sth-federation-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.902](https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.902)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_federation_story` (faction: federation, category: story, 217 events)
- **Title:** The Genesis Project (text key `STH_federation_story.902.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_nebula1` ([image](https://www.stnewhorizons.org/pictures/nebula1.webp))
- **Source file:** `STH_federation_story_events.txt`

## Description

We have been contacted by the project manager of the top secret Genesis Project, they are requesting \[root.GetName\] assistance with their project. Due to the security clearance levels the project leads are not at liberty to explain why, but they require us to complete a detailed scan and investigation of planet \[wok_planet.GetName\] to ensure that their initial scans are correct and that there is no life present on the planet.

## Trigger Conditions

The event can only fire if:

- Country flag *"united_federation_of_planets"* is set
- Is player-controlled

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remember this as target *"wok_ufp"*
- **Pick a random system:**
  - **Where:**
    - Is owned by Target "wok ufp"
    - **None of the following:**
      - **Any System Planet:**
        - Is a colony
    - **For any ship in system where:**
      - Ship size is **Research Station**
  - Set star flag *"wok_system"*
  - **Random System Planet:**
    - **Where:**
      - Is not a colony
    - Set Carrier Flag: Wok Planet
    - Remember this as target *"wok_planet"*

## Options (1)

1. Send a Ship.

## Option 1 of 1: Send a Ship.

Button text key: `STH_federation_story.902.a`

### Effects

- **Enable special project:**
  - Name: Planetary Investigation
  - Location: Event Target:Wok Planet

## Triggered By (1)

Events that fire this event:

- [`STH_federation_story.900`](https://www.stnewhorizons.org/ai/events/STH_federation_story.900.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [`STH_federation_story.900`](https://www.stnewhorizons.org/ai/events/STH_federation_story.900.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_federation_story.900`](https://www.stnewhorizons.org/ai/events/STH_federation_story.900.md)
- depth 1: [The Genesis Project](https://www.stnewhorizons.org/ai/events/STH_federation_story.901.md) (`STH_federation_story.901`)
- depth 1: [The Genesis Project](https://www.stnewhorizons.org/ai/events/STH_federation_story.902.md) (`STH_federation_story.902`) <- **this event**
- depth 1: [SOS Call Received](https://www.stnewhorizons.org/ai/events/STH_federation_story.905.md) (`STH_federation_story.905`)

## Flags set by this event

`wok_system`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
