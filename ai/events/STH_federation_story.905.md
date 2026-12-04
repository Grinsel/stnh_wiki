# SOS Call Received

- **Type:** Event
- **ID:** `STH_federation_story.905`
- **Listed in:** [Events > STH_federation_story](https://www.stnewhorizons.org/ai/events/groups/sth-federation-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.905](https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.905)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_federation_story` (faction: federation, category: story, 217 events)
- **Title:** SOS Call Received (text key `STH_federation_story.905.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_nebula1` ([image](https://www.stnewhorizons.org/pictures/nebula1.webp))
- **Source file:** `STH_federation_story_events.txt`

## Description

We are receiving a distress call on a Starfleet channel, from an unknown vessel claiming to be under attack by heavily armed assailants.

We are unable to identify the name of the ship under attack and the signal appears unlike any known Starfleet code. We should approach with caution.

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
  - Set star flag *"wok_system"*
  - **Random System Planet:**
    - **Where:**
      - Is not a colony
    - Set Carrier Flag: Wok Planet
    - Remember this as target *"wok_planet"*

## Options (3)

1. We must send aid.
2. Send a Science Flagship.
3. We will not respond to a trap.

## Option 1 of 3: We must send aid.

Button text key: `STH_federation_story.905.a`

### Effects

- **Enable special project:**
  - Name: Investigate SOS Message
  - Location: Event Target:Wok Planet

## Option 2 of 3: Send a Science Flagship.

Button text key: `STH_federation_story.905.c`

### Effects

- **Enable special project:**
  - Name: Investigate SOS Message
  - Location: Event Target:Wok Planet

## Option 3 of 3: We will not respond to a trap.

Button text key: `STH_federation_story.905.b`

## Triggered By (1)

Events that fire this event:

- [`STH_federation_story.900`](https://www.stnewhorizons.org/ai/events/STH_federation_story.900.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [`STH_federation_story.900`](https://www.stnewhorizons.org/ai/events/STH_federation_story.900.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_federation_story.900`](https://www.stnewhorizons.org/ai/events/STH_federation_story.900.md)
- depth 1: [The Genesis Project](https://www.stnewhorizons.org/ai/events/STH_federation_story.901.md) (`STH_federation_story.901`)
- depth 1: [The Genesis Project](https://www.stnewhorizons.org/ai/events/STH_federation_story.902.md) (`STH_federation_story.902`)
- depth 1: [SOS Call Received](https://www.stnewhorizons.org/ai/events/STH_federation_story.905.md) (`STH_federation_story.905`) <- **this event**

## Flags set by this event

`wok_system`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
