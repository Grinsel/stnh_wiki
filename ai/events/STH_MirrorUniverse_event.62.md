# Unequal Partners

- **Type:** Event
- **ID:** `STH_MirrorUniverse_event.62`
- **Listed in:** [Events > STH_MirrorUniverse_event](https://www.stnewhorizons.org/ai/events/groups/sth-mirroruniverse-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_event&selectedEvent=STH_MirrorUniverse_event.62](https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_event&selectedEvent=STH_MirrorUniverse_event.62)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_MirrorUniverse_event` (faction: mirror, category: misc, 98 events)
- **Title:** Unequal Partners (text key `STH_MirrorUniverse_event.62.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_empire_fleet` ([image](https://www.stnewhorizons.org/pictures/empire_fleet.webp))
- **Source file:** `STH_MirrorUniverse_events.txt`

## Description

With the Rebellion put down, it is feared that the alien slaves of the \[Root.GetName\] may rise up again and attempt to overthrow their \[Root.GetSpeciesName\] masters.

\[Root.GetRulerTitle\] \[Root.GetRulerName\] has decreed that in order to create a stronger empire and stifle any future dissent, the elevation in status of one of the leading races in the former rebellion would be effective.

The race that is picked to be freed will enjoy almost equal rights with \[Root.GetSpeciesName\]s and be allowed to command starships, lead armies, and hold public office. However, the throne would still be limited to \[Root.GetSpeciesName\]s only, in order to keep the purity of the \[Root.GetName\] as intact as possible.

## Trigger Conditions

The event can only fire if:

- Country flag *"alien_rebellion_crisis_completed"* is set
- Country flag *"terran_empire"* is set
- **None of these:**
  - Country flag *"vulcans_freed"* is set
  - Country flag *"andorians_freed"* is set
  - Country flag *"tellarites_freed"* is set
  - Country flag *"alien_rebellion_crisis_aftermath"* is set
- **Any Owned Pop Species:**
  - Is Species: Vulcan OR Is Species: Andorian OR Is Species: Aenar OR Is Species: Tellarite

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"alien_rebellion_crisis_aftermath"*

## Options (4)

1. Free the Vulcans.
2. Free the Andorians and Aenar.
3. Free the Tellarites.
4. The Throne shall remain Terran!

## Option 1 of 4: Free the Vulcans.

Button text key: `STH_MirrorUniverse_event.62.a`

### Shows if

The option is only shown if:

- **Any Owned Pop Species:**
  - Is Species: Vulcan

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_MirrorUniverse_event.63](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.63.md) after 90 days (random delay up to 90 days)

### Triggers events

- [Rise of the Vulcans](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.63.md) (`STH_MirrorUniverse_event.63`)

## Option 2 of 4: Free the Andorians and Aenar.

Button text key: `STH_MirrorUniverse_event.62.b`

### Shows if

The option is only shown if:

- **Any Owned Pop Species:**
  - Is Species: Andorian OR Is Species: Aenar

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_MirrorUniverse_event.64](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.64.md) after 90 days (random delay up to 90 days)

### Triggers events

- [Rise of the Andorians](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.64.md) (`STH_MirrorUniverse_event.64`)

## Option 3 of 4: Free the Tellarites.

Button text key: `STH_MirrorUniverse_event.62.c`

### Shows if

The option is only shown if:

- **Any Owned Pop Species:**
  - Is Species: Tellarite

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_MirrorUniverse_event.65](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.65.md) after 90 days (random delay up to 90 days)

### Triggers events

- [Rise of the Tellarites](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.65.md) (`STH_MirrorUniverse_event.65`)

## Option 4 of 4: The Throne shall remain Terran!

Button text key: `STH_MirrorUniverse_event.62.d`

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_five_year_pulse_country`

## Triggers (3)

Events this event fires:

- [Rise of the Vulcans](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.63.md) (`STH_MirrorUniverse_event.63`) - from option 1
- [Rise of the Andorians](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.64.md) (`STH_MirrorUniverse_event.64`) - from option 2
- [Rise of the Tellarites](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.65.md) (`STH_MirrorUniverse_event.65`) - from option 3

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [Unequal Partners](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.62.md) (`STH_MirrorUniverse_event.62`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Unequal Partners](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.62.md) (`STH_MirrorUniverse_event.62`) <- **this event**
- depth 1: [Rise of the Vulcans](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.63.md) (`STH_MirrorUniverse_event.63`)
- depth 1: [Rise of the Andorians](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.64.md) (`STH_MirrorUniverse_event.64`)
- depth 1: [Rise of the Tellarites](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.65.md) (`STH_MirrorUniverse_event.65`)

## Flags set by this event

`alien_rebellion_crisis_aftermath`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
