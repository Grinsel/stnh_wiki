# Unable to destroy the beacon

- **Type:** Event
- **ID:** `STH_borg_story.88`
- **Listed in:** [Events > STH_borg_story](https://www.stnewhorizons.org/ai/events/groups/sth-borg-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg_story&selectedEvent=STH_borg_story.88](https://www.stnewhorizons.org/events.html?namespace=STH_borg_story&selectedEvent=STH_borg_story.88)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_borg_story` (faction: borg, category: story, 102 events)
- **Title:** Unable to destroy the beacon (text key `STH_borg_story.88.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_deflector_attack` ([image](https://www.stnewhorizons.org/pictures/deflector.webp))
- **Source file:** `STH_borg_story_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

The Captain watches in horror as the Borg move on the members of the Starfleet team, the scream that comes across the comm system is chilling as one loyal officer is assimilated before being able to complete their task. The beacon blinks into life as the vibrations on the hull sound the arrival of more Borg Drones at the Captains location.

## Description variant 2 of 2

The Commander braces himself against the attack from the Borg Drone, having watched his team members hunted down relentlessly by the Borg Drones. A vicious slice from a curved knife-like appendages attached to the attacking drone makes a tear in the Commanders EV suit, knowing that his time is limited the Commander pulls out a Klingon mek'leth and lashes out against his attacker. The Commanders feeling of success is short lived as the beeping of the EV suits emergency alarm rings in his ear. He must return to the airlock.

## Options (1)

1. Retreat.

## Option 1 of 1: Retreat.

Button text key: `STH_borg_story.88.a`

### Effects

- Set country flag *"first_contact_deflector_success_bad"*
- Trigger event [STH_borg_story.89](https://www.stnewhorizons.org/ai/events/STH_borg_story.89.md)

### Triggers events

- [The flight of the Phoenix](https://www.stnewhorizons.org/ai/events/STH_borg_story.89.md) (`STH_borg_story.89`)

### Flags set

`first_contact_deflector_success_bad`

## Triggered By (1)

Events that fire this event:

- [The outer hull](https://www.stnewhorizons.org/ai/events/STH_borg_story.83.md) (`STH_borg_story.83`) - via option 1 "Release the locking clamps."

## Triggers (1)

Events this event fires:

- [The flight of the Phoenix](https://www.stnewhorizons.org/ai/events/STH_borg_story.89.md) (`STH_borg_story.89`) - from option 1

## Event Chain

Part of a chain of 43 events linked by triggering. Chain start: [Borg Cube Defeated!](https://www.stnewhorizons.org/ai/events/STH_borg_story.62.md) (`STH_borg_story.62`); this event is at depth 9.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Borg Cube Defeated!](https://www.stnewhorizons.org/ai/events/STH_borg_story.62.md) (`STH_borg_story.62`)
- depth 1: [They went back and assimilated Earth](https://www.stnewhorizons.org/ai/events/STH_borg_story.73.md) (`STH_borg_story.73`)
- depth 2: [Borg Invasion successful](https://www.stnewhorizons.org/ai/events/STH_borg_story.112.md) (`STH_borg_story.112`)
- depth 3: [First Contact Failed](https://www.stnewhorizons.org/ai/events/STH_borg_story.107.md) (`STH_borg_story.107`)
- depth 4: [`STH_borg_story.102`](https://www.stnewhorizons.org/ai/events/STH_borg_story.102.md)
- depth 5: [This far, no further!](https://www.stnewhorizons.org/ai/events/STH_borg_story.95.md) (`STH_borg_story.95`)
- depth 6: [Warp speed achieved](https://www.stnewhorizons.org/ai/events/STH_borg_story.91.md) (`STH_borg_story.91`)
- depth 7: [The flight of the Phoenix](https://www.stnewhorizons.org/ai/events/STH_borg_story.90.md) (`STH_borg_story.90`)
- depth 8: [The flight of the Phoenix](https://www.stnewhorizons.org/ai/events/STH_borg_story.89.md) (`STH_borg_story.89`)
- depth 9: [Unable to destroy the beacon](https://www.stnewhorizons.org/ai/events/STH_borg_story.88.md) (`STH_borg_story.88`) <- **this event**

## Flags set by this event

`first_contact_deflector_success_bad`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
