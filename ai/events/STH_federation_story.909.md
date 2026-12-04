# Send a crew to the Enterprise

- **Type:** Event
- **ID:** `STH_federation_story.909`
- **Listed in:** [Events > STH_federation_story](https://www.stnewhorizons.org/ai/events/groups/sth-federation-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.909](https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.909)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_federation_story` (faction: federation, category: story, 217 events)
- **Title:** Send a crew to the Enterprise (text key `STH_federation_story.909.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_kelvin_enterprise` ([image](https://www.stnewhorizons.org/pictures/kelvin_enterprise.webp))
- **Source file:** `STH_federation_story_events.txt`

## Description

Our tactical officer has made an astute observation, they believe they could bring the disabled USS Enterprise into the fight against Khan using a small team. The ship could help turn the tide in the battle.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remember this as target *"federation_wok"*
- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Wok Planet
  - Remember this as target *"federation_augment_invasion"*

## Options (2)

1. Send a crew to the Enterprise.
2. The ship is of no use to us.

## Option 1 of 2: Send a crew to the Enterprise.

Button text key: `STH_federation_story.909.a`

### Requires

The option can only be picked if:

- **The owner:**
  - Has Influence: Amount: more than 150

### Effects

- Gain Influence -150, Trained Officers -35
- Set country flag *"captured_the_enterprise"*
- Create Kelvin Enterprise Fleet: **yes**
- **The newly created fleet:**
  - Set fleet flag *"kelvin_enterprise_fleet"*
  - Set Location: Event Target:Federation Augment Invasion
  - Transfer ownership to: Target "federation wok"
  - Transfer control to: Target "federation wok"
- **Pick a random owned ship:**
  - **Where:**
    - Ship flag *"kelvin_enterprise"* is set
  - +0.33 Reduce Hp Percent

### Flags set

`captured_the_enterprise`, `kelvin_enterprise_fleet`

## Option 2 of 2: The ship is of no use to us.

Button text key: `STH_federation_story.909.b`

## Triggered By (1)

Events that fire this event:

- [Incoming Communication](https://www.stnewhorizons.org/ai/events/STH_federation_story.907.md) (`STH_federation_story.907`) - via option 2 "We cannot allow you to destroy this ship."

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [Incoming Communication](https://www.stnewhorizons.org/ai/events/STH_federation_story.907.md) (`STH_federation_story.907`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Incoming Communication](https://www.stnewhorizons.org/ai/events/STH_federation_story.907.md) (`STH_federation_story.907`)
- depth 1: [The Vengeance turns its weapons on us](https://www.stnewhorizons.org/ai/events/STH_federation_story.908.md) (`STH_federation_story.908`)
- depth 1: [Send a crew to the Enterprise](https://www.stnewhorizons.org/ai/events/STH_federation_story.909.md) (`STH_federation_story.909`) <- **this event**

## Flags set by this event

`captured_the_enterprise`, `kelvin_enterprise_fleet`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
