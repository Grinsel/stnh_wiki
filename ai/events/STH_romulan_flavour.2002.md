# STH_romulan_flavour.2002

- **Type:** Event
- **ID:** `STH_romulan_flavour.2002`
- **Listed in:** [Events > STH_romulan_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-romulan-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_romulan_flavour&selectedEvent=STH_romulan_flavour.2002](https://www.stnewhorizons.org/events.html?namespace=STH_romulan_flavour&selectedEvent=STH_romulan_flavour.2002)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_romulan_flavour` (faction: romulan, category: misc, 37 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_romulan_flavour_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"garidian_republic"* is set
  - **If the following is true:**
    - Has civic **Domestic Focus**
  - **Then do:**
    - Force Remove Civic: Domestic Focus
  - **If the following is true:**
    - Has active modifier **Realistic Expansion III**
  - **Then do:**
    - Remove modifier **"Realistic Expansion III"**
    - Apply modifier **"Realistic Expansion I"** for -1 days
- *Log: "Garidian expansion allowed"*

## Triggered By (1)

Events that fire this event:

- [The Garidian expansion](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.2001.md) (`STH_romulan_flavour.2001`) - via option 1 "Allow the Garidians to expand."

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [`STH_romulan_flavour.2000`](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.2000.md); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_romulan_flavour.2000`](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.2000.md)
- depth 1: [The Garidian expansion](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.2001.md) (`STH_romulan_flavour.2001`)
- depth 2: [`STH_romulan_flavour.2002`](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.2002.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
