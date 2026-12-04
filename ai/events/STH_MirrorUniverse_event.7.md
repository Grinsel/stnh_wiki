# Failed Capture

- **Type:** Event
- **ID:** `STH_MirrorUniverse_event.7`
- **Listed in:** [Events > STH_MirrorUniverse_event](https://www.stnewhorizons.org/ai/events/groups/sth-mirroruniverse-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_event&selectedEvent=STH_MirrorUniverse_event.7](https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_event&selectedEvent=STH_MirrorUniverse_event.7)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_MirrorUniverse_event` (faction: mirror, category: misc, 98 events)
- **Title:** Failed Capture (text key `STH_MirrorUniverse_event.7.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_tholian_destroyed` ([image](https://www.stnewhorizons.org/pictures/tholian_destroyed.webp))
- **Source file:** `STH_MirrorUniverse_events.txt`

## Description

Whilst engaged in combat against the \[tholian_assembly.GetSpeciesName\] Scout Ship, \[Root.GetLeaderName\] ordered that a \[tholian_assembly.GetSpeciesName\] be beamed aboard to be interrogated. Unfortunately the \[tholian_assembly.GetSpeciesNamePlural\] detected the transporter beam and were able to deflect it. They then set the auto-destruct on the ship to ensure that no one was captured.

With no way of knowing where the \[tholian_assembly.GetSpeciesName\] Base is, the \[Root.Owner.GetName\] will have to hope that either a new intelligence lead becomes available or that they can defeat the Rebellion without the futuristic ship...

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"tholian_scout_faction"* is set
  - **Every Controlled Fleet:**
    - Destroy Fleet: This

## Options (1)

1. We must do better!

## Option 1 of 1: We must do better!

Button text key: `STH_MirrorUniverse_event.7.a`

### Effects

- **The owner:**
  - End event chain: *"capture_defiant_chain"*
- ***Behind the scenes:***
  - **The owner:**
    - Trigger event [STH_MirrorUniverse_event.35](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.35.md) after 365 days (random delay up to 180 days)

### Triggers events

- [New Intelligence](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.35.md) (`STH_MirrorUniverse_event.35`)

## Triggers (1)

Events this event fires:

- [New Intelligence](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.35.md) (`STH_MirrorUniverse_event.35`) - from option 1

## Event Chain

Part of a chain of 24 events linked by triggering. Chain start: [Failed Capture](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.7.md) (`STH_MirrorUniverse_event.7`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Failed Capture](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.7.md) (`STH_MirrorUniverse_event.7`) <- **this event**
- depth 1: [New Intelligence](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.35.md) (`STH_MirrorUniverse_event.35`)
- depth 2: [Last Hope](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.5.md) (`STH_MirrorUniverse_event.5`)
- depth 3: [Last Hope](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.6.md) (`STH_MirrorUniverse_event.6`)
- depth 3: [The NX No More](https://www.stnewhorizons.org/ai/events/STH_terran_story.125.md) (`STH_terran_story.125`)
- depth 3: [`STH_terran_story.130`](https://www.stnewhorizons.org/ai/events/STH_terran_story.130.md)
- depth 3: [`STH_terran_story.131`](https://www.stnewhorizons.org/ai/events/STH_terran_story.131.md)
- depth 3: [`STH_terran_story.132`](https://www.stnewhorizons.org/ai/events/STH_terran_story.132.md)
- depth 2: [Shattered](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.13.md) (`STH_MirrorUniverse_event.13`)
- depth 2: [Failed Capture](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.8.md) (`STH_MirrorUniverse_event.8`)
- depth 4: [Mutiny!](https://www.stnewhorizons.org/ai/events/STH_terran_story.116.md) (`STH_terran_story.116`)
- depth 4: [To Boldly Conquer](https://www.stnewhorizons.org/ai/events/STH_terran_story.114.md) (`STH_terran_story.114`)
- depth 4: [To Boldly Conquer](https://www.stnewhorizons.org/ai/events/STH_terran_story.117.md) (`STH_terran_story.117`)
- depth 4: [To Boldly Conquer](https://www.stnewhorizons.org/ai/events/STH_terran_story.123.md) (`STH_terran_story.123`)
- depth 4: [The NX No More](https://www.stnewhorizons.org/ai/events/STH_terran_story.124.md) (`STH_terran_story.124`)
- depth 4: [The NX No More](https://www.stnewhorizons.org/ai/events/STH_terran_story.118.md) (`STH_terran_story.118`)
- depth 3: [Interrogation](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.9.md) (`STH_MirrorUniverse_event.9`)
- depth 5: [Triumph in Peril](https://www.stnewhorizons.org/ai/events/STH_terran_story.112.md) (`STH_terran_story.112`)
- depth 5: [Intruders!](https://www.stnewhorizons.org/ai/events/STH_terran_story.115.md) (`STH_terran_story.115`)
- depth 4: [An Unlikely Bargain](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.10.md) (`STH_MirrorUniverse_event.10`)
- depth 4: [No Deal](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.11.md) (`STH_MirrorUniverse_event.11`)
- depth 4: [No Deal](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.12.md) (`STH_MirrorUniverse_event.12`)
- depth 4: [Fractured](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.14.md) (`STH_MirrorUniverse_event.14`)
- depth 6: [The NX No More](https://www.stnewhorizons.org/ai/events/STH_terran_story.119.md) (`STH_terran_story.119`)

## Situation log event chains

This event starts, advances, checks or ends these situation-log event chains (quest entries):

### `capture_defiant_chain`

- **Title:** none in the data
- **Picture:** `sth_GFX_evt_defiant_in_base2`
- **Source file:** `STH_MirrorUniverse_event_chains.txt`
- **Other events referring to it (17):** [Last Hope](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.5.md) (`STH_MirrorUniverse_event.5`), [Failed Capture](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.8.md) (`STH_MirrorUniverse_event.8`), [No Deal](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.12.md) (`STH_MirrorUniverse_event.12`), [Shattered](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.13.md) (`STH_MirrorUniverse_event.13`), [Shattered Hopes](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.15.md) (`STH_MirrorUniverse_event.15`), [Shattered Hopes](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.16.md) (`STH_MirrorUniverse_event.16`), [Alien Victory](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.31.md) (`STH_MirrorUniverse_event.31`), [Alien Victory](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.33.md) (`STH_MirrorUniverse_event.33`), [New Intelligence](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.35.md) (`STH_MirrorUniverse_event.35`), [Upgrade Denied](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.36.md) (`STH_MirrorUniverse_event.36`), [Rebel Resolve](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.37.md) (`STH_MirrorUniverse_event.37`), [Rebellion Crushed](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.40.md) (`STH_MirrorUniverse_event.40`), [Bright Future Ahead](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.43.md) (`STH_MirrorUniverse_event.43`), [Upgrade Denied](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.44.md) (`STH_MirrorUniverse_event.44`), [Failed Insurrection](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.45.md) (`STH_MirrorUniverse_event.45`), [New Leadership](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.46.md) (`STH_MirrorUniverse_event.46`), [Failed Future](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.47.md) (`STH_MirrorUniverse_event.47`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
