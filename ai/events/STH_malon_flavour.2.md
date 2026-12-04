# Waste Management

- **Type:** Event
- **ID:** `STH_malon_flavour.2`
- **Listed in:** [Events > STH_malon_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-malon-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_malon_flavour&selectedEvent=STH_malon_flavour.2](https://www.stnewhorizons.org/events.html?namespace=STH_malon_flavour&selectedEvent=STH_malon_flavour.2)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_malon_flavour` (faction: generic, category: misc, 17 events)
- **Title:** Waste Management (text key `STH_malon_flavour.2.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_malonFreigher1` ([image](https://www.stnewhorizons.org/pictures/malon1.webp))
- **Source file:** `STH_malon_flavour_events.txt`

## Description

Our usage of Anti-matter to power our colonies has allowed us to grow strong and powerful, however our efforts to recycle the waste products has long eluded us. As a result the harmful theta radiation has risen to a point where it needs to be dumped, we should task one of our dutiful Waste export ships with the role of removing and disposing the waste somewhere else. Failure to do so will result in a dangerous build up of Theta radiation on our worlds, judging by our usage we can expect these levels to build every five years.

## Trigger Conditions

The event can only fire if:

- Country flag *"malon_sanctity"* is set
- **Not:** Country flag *"malon_waste_disposal_tech"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Planet Malon Prime
  - Remember this globally as target *"planet_malon_prime"*

## Options (2)

1. Time to take out the rubbish.
2. Let the waste build up.

## Option 1 of 2: Time to take out the rubbish.

Button text key: `STH_malon_flavour.2.a`

### Effects

- Trigger event [STH_malon_flavour.11](https://www.stnewhorizons.org/ai/events/STH_malon_flavour.11.md) after 7 days (random delay up to 2 days)

### Triggers events

- [Waste ready for collection](https://www.stnewhorizons.org/ai/events/STH_malon_flavour.11.md) (`STH_malon_flavour.11`)

## Option 2 of 2: Let the waste build up.

Button text key: `STH_malon_flavour.2.b`

### Effects

- Set country flag *"waste_neglected"*
- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Planet Malon Prime
  - Set Carrier Flag: Waste Build Up
  - +2 Add Planet Devastation
  - Apply modifier **"Toxic Waste build up"** for 1800 days
- ***Behind the scenes:***
  - Trigger event [STH_malon_flavour.3](https://www.stnewhorizons.org/ai/events/STH_malon_flavour.3.md) after 1800 days (random delay up to 7 days)

### Triggers events

- [Theta radiation subsides](https://www.stnewhorizons.org/ai/events/STH_malon_flavour.3.md) (`STH_malon_flavour.3`)

### Flags set

`waste_neglected`

## Triggered By (2)

Events that fire this event:

- [`STH_malon_flavour.1`](https://www.stnewhorizons.org/ai/events/STH_malon_flavour.1.md) - via its own effects (not a specific option)
- [Theta Radiation ready to be dumped](https://www.stnewhorizons.org/ai/events/STH_malon_flavour.4.md) (`STH_malon_flavour.4`) - via option 4 "Reconsider."

## Triggers (2)

Events this event fires:

- [Theta radiation subsides](https://www.stnewhorizons.org/ai/events/STH_malon_flavour.3.md) (`STH_malon_flavour.3`) - from option 2
- [Waste ready for collection](https://www.stnewhorizons.org/ai/events/STH_malon_flavour.11.md) (`STH_malon_flavour.11`) - from option 1

## Event Chain

Part of a chain of 5 events linked by triggering. Chain start: [`STH_malon_flavour.1`](https://www.stnewhorizons.org/ai/events/STH_malon_flavour.1.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_malon_flavour.1`](https://www.stnewhorizons.org/ai/events/STH_malon_flavour.1.md)
- depth 1: [Waste Management](https://www.stnewhorizons.org/ai/events/STH_malon_flavour.2.md) (`STH_malon_flavour.2`) <- **this event**
- depth 2: [Waste ready for collection](https://www.stnewhorizons.org/ai/events/STH_malon_flavour.11.md) (`STH_malon_flavour.11`)
- depth 2: [Theta radiation subsides](https://www.stnewhorizons.org/ai/events/STH_malon_flavour.3.md) (`STH_malon_flavour.3`)
- depth 2: [Theta Radiation ready to be dumped](https://www.stnewhorizons.org/ai/events/STH_malon_flavour.4.md) (`STH_malon_flavour.4`)

## Flags set by this event

`waste_neglected`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
