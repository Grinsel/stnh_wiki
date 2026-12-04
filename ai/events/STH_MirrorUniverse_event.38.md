# Future Imperfect

- **Type:** Event
- **ID:** `STH_MirrorUniverse_event.38`
- **Listed in:** [Events > STH_MirrorUniverse_event](https://www.stnewhorizons.org/ai/events/groups/sth-mirroruniverse-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_event&selectedEvent=STH_MirrorUniverse_event.38](https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_event&selectedEvent=STH_MirrorUniverse_event.38)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_MirrorUniverse_event` (faction: mirror, category: misc, 98 events)
- **Title:** Future Imperfect (text key `STH_MirrorUniverse_event.38.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_defiant_earth` ([image](https://www.stnewhorizons.org/pictures/defiant_earth.webp))
- **Source file:** `STH_MirrorUniverse_events.txt`

## Description

\[Root.GetLeaderName\] has successfully delivered the Defiant to Imperial Starfleet Command as ordered. The Admiralty and even the \[terran_empire.GetRulerTitle\] are extremely pleased with the good results. It would seem that a promising career is in the cards for \[Root.GetLeaderName\], as well as the end of Rebellion and the technological advancement of the \[terran_empire.GetName\].

The scientists studying the Defiant believe that it will take many years to fully understand its futuristic technology, and it is unlikely they can do anything in the meantime to rapidly develop any new weapons. The Admiralty now believe the best course of action will be to take the Defiant to \[coalition_of_hope.Capital.GetName\] and crush the Rebellion.

## Options (2)

1. Time to strike!
2. The Defiant was not required.

## Option 1 of 2: Time to strike!

Button text key: `STH_MirrorUniverse_event.38.a`

### Shows if

The option is only shown if:

- **The owner:**
  - Is at war with Target "coalition of hope"

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_MirrorUniverse_event.39](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.39.md)
- **The owner:**
  - **Enable special project:**
    - Name: Crush the Rebellion
    - Location: Event Target:Coalition Of Hope.Capital Scope

### Triggers events

- [Crush the Rebellion](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.39.md) (`STH_MirrorUniverse_event.39`)

## Option 2 of 2: The Defiant was not required.

Button text key: `STH_MirrorUniverse_event.38.b`

### Shows if

The option is only shown if:

- **The owner:**
  - **Not:** Is at war with Target "coalition of hope"

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_MirrorUniverse_event.43](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.43.md)

### Triggers events

- [Bright Future Ahead](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.43.md) (`STH_MirrorUniverse_event.43`)

## Triggers (2)

Events this event fires:

- [Crush the Rebellion](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.39.md) (`STH_MirrorUniverse_event.39`) - from option 1
- [Bright Future Ahead](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.43.md) (`STH_MirrorUniverse_event.43`) - from option 2

## Event Chain

Part of a chain of 6 events linked by triggering. Chain start: [Future Imperfect](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.38.md) (`STH_MirrorUniverse_event.38`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Future Imperfect](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.38.md) (`STH_MirrorUniverse_event.38`) <- **this event**
- depth 1: [Crush the Rebellion](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.39.md) (`STH_MirrorUniverse_event.39`)
- depth 1: [Bright Future Ahead](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.43.md) (`STH_MirrorUniverse_event.43`)
- depth 2: [The Mirror Darkens](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.54.md) (`STH_MirrorUniverse_event.54`)
- depth 3: [Rebellion Crushed](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.40.md) (`STH_MirrorUniverse_event.40`)
- depth 3: [New Leadership](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.46.md) (`STH_MirrorUniverse_event.46`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
