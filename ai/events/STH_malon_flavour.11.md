# Waste ready for collection

- **Type:** Event
- **ID:** `STH_malon_flavour.11`
- **Listed in:** [Events > STH_malon_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-malon-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_malon_flavour&selectedEvent=STH_malon_flavour.11](https://www.stnewhorizons.org/events.html?namespace=STH_malon_flavour&selectedEvent=STH_malon_flavour.11)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_malon_flavour` (faction: generic, category: misc, 17 events)
- **Title:** Waste ready for collection (text key `STH_malon_flavour.11.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_malonFreighe2` ([image](https://www.stnewhorizons.org/pictures/malon2.webp))
- **Source file:** `STH_malon_flavour_events.txt`

## Description

Planetside collection agents have prepared waste for collection on \[waste_collection_planet.GetName\], we must send a ship to collect and dispose of the waste before the containment fields start to break down and the deadly theta radiation is released.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Galaxy Planet:**
  - **Where:**
    - Is a colony
    - Is owned by The root scope -> The owner
  - Remember this as target *"waste_collection_planet"*

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `sth_understood`

### Effects

- **Enable special project:**
  - Name: Waste Collection
  - Location: Event Target:Waste Collection Planet
  - Owner: Root

## Triggered By (1)

Events that fire this event:

- [Waste Management](https://www.stnewhorizons.org/ai/events/STH_malon_flavour.2.md) (`STH_malon_flavour.2`) - via option 1 "Time to take out the rubbish."

## Event Chain

Part of a chain of 5 events linked by triggering. Chain start: [`STH_malon_flavour.1`](https://www.stnewhorizons.org/ai/events/STH_malon_flavour.1.md); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_malon_flavour.1`](https://www.stnewhorizons.org/ai/events/STH_malon_flavour.1.md)
- depth 1: [Waste Management](https://www.stnewhorizons.org/ai/events/STH_malon_flavour.2.md) (`STH_malon_flavour.2`)
- depth 2: [Waste ready for collection](https://www.stnewhorizons.org/ai/events/STH_malon_flavour.11.md) (`STH_malon_flavour.11`) <- **this event**
- depth 2: [Theta radiation subsides](https://www.stnewhorizons.org/ai/events/STH_malon_flavour.3.md) (`STH_malon_flavour.3`)
- depth 2: [Theta Radiation ready to be dumped](https://www.stnewhorizons.org/ai/events/STH_malon_flavour.4.md) (`STH_malon_flavour.4`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
