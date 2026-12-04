# Our forces removed from Weytahn

- **Type:** Event
- **ID:** `STH_andorian_flavour.22`
- **Listed in:** [Events > STH_andorian_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-andorian-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_andorian_flavour&selectedEvent=STH_andorian_flavour.22](https://www.stnewhorizons.org/events.html?namespace=STH_andorian_flavour&selectedEvent=STH_andorian_flavour.22)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_andorian_flavour` (faction: andorian, category: misc, 31 events)
- **Title:** Our forces removed from Weytahn (text key `STH_andorian_flavour.22.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `ROOT`
- **Picture:** `sth_GFX_evt_andor_weytahn_1` ([image](https://www.stnewhorizons.org/pictures/andor_weytahn.webp))
- **Source file:** `STH_andorian_flavour_events.txt`

## Description

Regretfully our troops were captured and removed from the planet by a sneaky and cowardly attack by the Vulcans, our troops have been returned to us but we have lost what little hold we have over the colony and it appears the Vulcan's have fortified their position preventing any reattempt.

## Trigger Conditions

The event can only fire if:

- Country flag *"andorian_empire"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **For every country:**
  - **Where:**
    - Has communications with Target "andorian empire"
    - **None of these:**
      - Is the same as Target "vulcan high command"
  - Trigger event [STH_andorian_flavour.23](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.23.md)

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `sth_understood`

### Effects

- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Planet Weytahn
  - **The star system:**
    - **Remove Claims:**
      - Who: THIS

## Triggered By (1)

Events that fire this event:

- [Andorian troops on Paan Mokar](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.14.md) (`STH_andorian_flavour.14`) - via option 2 "There is no need for Human involvement."

## Triggers (1)

Events this event fires:

- [Andor withdraws from Weytahn](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.23.md) (`STH_andorian_flavour.23`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 25 events linked by triggering. Chain start: [`STH_andorian_flavour.10`](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.10.md); this event is at depth 5.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_andorian_flavour.10`](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.10.md)
- depth 1: [Weytahn](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.11.md) (`STH_andorian_flavour.11`)
- depth 2: [Incoming Message from Andorian Empire](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.12.md) (`STH_andorian_flavour.12`)
- depth 3: [Weytahn request rejected](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.13.md) (`STH_andorian_flavour.13`)
- depth 4: [Andorian troops on Paan Mokar](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.14.md) (`STH_andorian_flavour.14`)
- depth 5: [Our forces removed from Weytahn](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.22.md) (`STH_andorian_flavour.22`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
