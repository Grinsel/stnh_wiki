# Interrogation

- **Type:** Event
- **ID:** `STH_MirrorUniverse_event.9`
- **Listed in:** [Events > STH_MirrorUniverse_event](https://www.stnewhorizons.org/ai/events/groups/sth-mirroruniverse-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_event&selectedEvent=STH_MirrorUniverse_event.9](https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_event&selectedEvent=STH_MirrorUniverse_event.9)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_MirrorUniverse_event` (faction: mirror, category: misc, 98 events)
- **Title:** Interrogation (text key `STH_MirrorUniverse_event.9.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_tholian_captured` ([image](https://www.stnewhorizons.org/pictures/tholian_captured.webp))
- **Source file:** `STH_MirrorUniverse_events.txt`

## Description

Whilst engaged in combat against the \[tholian_assembly.GetSpeciesName\] Scout Ship, \[Root.GetLeaderName\] ordered that a Tholian be beamed aboard to be interrogated. The \[tholian_assembly.GetSpeciesNamePlural\] were unable to deflect the transporter beam, but they managed to set the self-destruct to stop anyone else from being captured.

With the \[tholian_assembly.GetSpeciesName\] in custody, \[Root.GetLeaderName\] demanded that the \[tholian_assembly.GetSpeciesName\] reveal the location of its base. The \[tholian_assembly.GetSpeciesName\], naturally, refused. \[Root.GetLeaderName\] consulted with the First Officer, who advised that they try and make deal with the creature. However, the Security Officer advised that they decrease the temperature in the holding cell, so as to torture the \[tholian_assembly.GetSpeciesName\] into giving them the required information.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"tholian_scout_faction"* is set
  - **Every Controlled Fleet:**
    - Destroy Fleet: This

## Options (2)

1. Try to make a deal...
2. Lower the temperature!

## Option 1 of 2: Try to make a deal...

Button text key: `STH_MirrorUniverse_event.9.a`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **20:**
      - Trigger event [STH_MirrorUniverse_event.10](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.10.md)
    - **56:**
      - Trigger event [STH_MirrorUniverse_event.11](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.11.md)
    - **24:**
      - Trigger event [STH_MirrorUniverse_event.12](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.12.md)

### Triggers events

- [An Unlikely Bargain](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.10.md) (`STH_MirrorUniverse_event.10`)
- [No Deal](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.11.md) (`STH_MirrorUniverse_event.11`)
- [No Deal](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.12.md) (`STH_MirrorUniverse_event.12`)

## Option 2 of 2: Lower the temperature!

Button text key: `STH_MirrorUniverse_event.9.b`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **30:**
      - Trigger event [STH_MirrorUniverse_event.13](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.13.md)
    - **70:**
      - **Modifier:**
        - `factor = 10000`
        - Canon Mode Activated: **yes**
      - Trigger event [STH_MirrorUniverse_event.14](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.14.md)

### Triggers events

- [Shattered](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.13.md) (`STH_MirrorUniverse_event.13`)
- [Fractured](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.14.md) (`STH_MirrorUniverse_event.14`)

## Triggers (5)

Events this event fires:

- [An Unlikely Bargain](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.10.md) (`STH_MirrorUniverse_event.10`) - from option 1
- [No Deal](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.11.md) (`STH_MirrorUniverse_event.11`) - from option 1
- [No Deal](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.12.md) (`STH_MirrorUniverse_event.12`) - from option 1
- [Shattered](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.13.md) (`STH_MirrorUniverse_event.13`) - from option 2
- [Fractured](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.14.md) (`STH_MirrorUniverse_event.14`) - from option 2

## Event Chain

Part of a chain of 24 events linked by triggering. Chain start: [Failed Capture](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.7.md) (`STH_MirrorUniverse_event.7`); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Failed Capture](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.7.md) (`STH_MirrorUniverse_event.7`)
- depth 1: [New Intelligence](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.35.md) (`STH_MirrorUniverse_event.35`)
- depth 2: [Shattered](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.13.md) (`STH_MirrorUniverse_event.13`)
- depth 3: [Interrogation](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.9.md) (`STH_MirrorUniverse_event.9`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
