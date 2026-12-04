# Rise of the Tellarites

- **Type:** Event
- **ID:** `STH_MirrorUniverse_event.65`
- **Listed in:** [Events > STH_MirrorUniverse_event](https://www.stnewhorizons.org/ai/events/groups/sth-mirroruniverse-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_event&selectedEvent=STH_MirrorUniverse_event.65](https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_event&selectedEvent=STH_MirrorUniverse_event.65)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_MirrorUniverse_event` (faction: mirror, category: misc, 98 events)
- **Title:** Rise of the Tellarites (text key `STH_MirrorUniverse_event.65.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_empire_fleet` ([image](https://www.stnewhorizons.org/pictures/empire_fleet.webp))
- **Source file:** `STH_MirrorUniverse_events.txt`

## Description

\[terran_empire.GetRulerTitle\] \[terran_empire.GetRulerName\] has decreed today that the Tellarite race is now free and stands equal amongst the Terrans. They will have (nearly) the same rights as Terrans, providing they swear fealty to the \[terran_empire.GetRulerTitle\] and the Empire.

The other alien races that remain as slaves throughout the Terran Empire are furious, but with the combined strength and power of the Terrans and their new Tellarite allies, they are all but powerless to do anything but silently scream in anger...

## Trigger Conditions

The event can only fire if:

- Country flag *"terran_empire"* is set

## Options (1)

1. Long live the Empire!

## Option 1 of 1: Long live the Empire!

Button text key: `STH_MirrorUniverse_event.65.a`

### Effects

- ***Behind the scenes:***
  - Set country flag *"tellarites_freed"*
  - Remove country flag *"alien_rebellion_crisis_aftermath"*
- **Random Owned Pop Group:**
  - **Where:**
    - Is Species: Tellarite
  - **Set Citizenship Type:**
    - Empire: Event Target:Terran Empire
    - Type: Full Citizenship
    - Cooldown: **yes**
  - **Set Living Standard:**
    - Empire: Event Target:Terran Empire
    - Type: Decent Living Standards
    - Cooldown: **yes**

### Flags set

`tellarites_freed`

## Triggered By (1)

Events that fire this event:

- [Unequal Partners](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.62.md) (`STH_MirrorUniverse_event.62`) - via option 3 "Free the Tellarites."

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [Unequal Partners](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.62.md) (`STH_MirrorUniverse_event.62`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Unequal Partners](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.62.md) (`STH_MirrorUniverse_event.62`)
- depth 1: [Rise of the Vulcans](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.63.md) (`STH_MirrorUniverse_event.63`)
- depth 1: [Rise of the Andorians](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.64.md) (`STH_MirrorUniverse_event.64`)
- depth 1: [Rise of the Tellarites](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.65.md) (`STH_MirrorUniverse_event.65`) <- **this event**

## Flags set by this event

`tellarites_freed`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
