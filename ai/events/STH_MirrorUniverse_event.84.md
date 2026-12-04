# Civil War!

- **Type:** Event
- **ID:** `STH_MirrorUniverse_event.84`
- **Listed in:** [Events > STH_MirrorUniverse_event](https://www.stnewhorizons.org/ai/events/groups/sth-mirroruniverse-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_event&selectedEvent=STH_MirrorUniverse_event.84](https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_event&selectedEvent=STH_MirrorUniverse_event.84)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_MirrorUniverse_event` (faction: mirror, category: misc, 98 events)
- **Title:** Civil War! (text key `STH_MirrorUniverse_event.84.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_empire_fleet` ([image](https://www.stnewhorizons.org/pictures/empire_fleet.webp))
- **Source file:** `STH_MirrorUniverse_events.txt`

## Description

A splinter faction, calling themselves the \[terran_rebel_1.GetName\], has formed in the \[terran_rebel_system_1.GetName\] system on the planet \[terran_rebel_planet_1.GetName\]. Led by \[terran_rebel_1.GetRulerTitle\] \[terran_rebel_1.GetRulerName\], they believe that the \[Root.GetName\] has become stale and should be replaced by what they perceive to be stronger leadership.

These rebels will need to be crushed swiftly and brutally, to send a message that the \[Root.GetName\] does not tolerate treachery...

## Trigger Conditions

The event can only fire if:

- **For any owned planet where:**
  - Is not the capital

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned planet:**
  - **Where:**
    - **Not:** Is the capital world
  - Create Terran Rebel Country: **yes**
  - **The newly created country:**
    - Remember this as target *"terran_rebel_1"*
  - Remember this as target *"terran_rebel_planet_1"*
  - **The star system:**
    - Remember this as target *"terran_rebel_system_1"*
  - Transfer ownership to: last_created_country

## Options (1)

1. They will be destroyed!

## Option 1 of 1: They will be destroyed!

Button text key: `STH_MirrorUniverse_event.84.a`

### Effects

- ***Behind the scenes:***
  - Set country flag *"terran_first_civilwar_occured"*
  - Remove country flag *"terran_first_civilwar_prebegun"*
  - Set country flag *"recent_civil_war"* (7300 days)

### Flags set

`recent_civil_war`, `terran_first_civilwar_occured`

## Triggered By (1)

Events that fire this event:

- [`STH_MirrorUniverse_event.83`](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.83.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [`STH_MirrorUniverse_event.90`](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.90.md); this event is at depth 3.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_MirrorUniverse_event.90`](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.90.md)
- depth 1: [`STH_MirrorUniverse_event.91`](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.91.md)
- depth 2: [`STH_MirrorUniverse_event.83`](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.83.md)
- depth 3: [Civil War!](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.84.md) (`STH_MirrorUniverse_event.84`) <- **this event**

## Flags set by this event

`recent_civil_war`, `terran_first_civilwar_occured`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
