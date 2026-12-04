# Raid unsuccessful

- **Type:** Event
- **ID:** `STH_andorian_flavour.19`
- **Listed in:** [Events > STH_andorian_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-andorian-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_andorian_flavour&selectedEvent=STH_andorian_flavour.19](https://www.stnewhorizons.org/events.html?namespace=STH_andorian_flavour&selectedEvent=STH_andorian_flavour.19)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_andorian_flavour` (faction: andorian, category: misc, 31 events)
- **Title:** Raid unsuccessful (text key `STH_andorian_flavour.19.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `ROOT`
- **Picture:** `sth_GFX_evt_andor_weytahn_2` ([image](https://www.stnewhorizons.org/pictures/andor_weytahn2.webp))
- **Source file:** `STH_andorian_flavour_events.txt`

## Description

Our raid on Paan Mokar was not successful and appears to have ended in a firefight between our forces and the Andorians entrenched on the surface. Bloodshed is always a regretable outcome of situations like this and it is logical that this act will result in a negative outcome from the Andorian government.

## Trigger Conditions

The event can only fire if:

- **The owner:**
  - Country flag *"vulcan_high_command"* is set
  - **Not:** Country flag *"confederacy_of_surak"* is set

## Options (1)

1. We await the Andorian response.

## Option 1 of 1: We await the Andorian response.

Button text key: `STH_andorian_flavour.19.a`

### Effects

- **The owner:**
  - Gain Unity -20, Influence -20
- **The fleet:**
  - **The leader:**
    - -100 Add Experience

## Triggered By (1)

Events that fire this event:

- [Andorian troops on Paan Mokar](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.14.md) (`STH_andorian_flavour.14`) - via option 2 "There is no need for Human involvement."

## Event Chain

Part of a chain of 25 events linked by triggering. Chain start: [`STH_andorian_flavour.10`](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.10.md); this event is at depth 5.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_andorian_flavour.10`](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.10.md)
- depth 1: [Weytahn](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.11.md) (`STH_andorian_flavour.11`)
- depth 2: [Incoming Message from Andorian Empire](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.12.md) (`STH_andorian_flavour.12`)
- depth 3: [Weytahn request rejected](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.13.md) (`STH_andorian_flavour.13`)
- depth 4: [Andorian troops on Paan Mokar](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.14.md) (`STH_andorian_flavour.14`)
- depth 5: [Raid unsuccessful](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.19.md) (`STH_andorian_flavour.19`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
