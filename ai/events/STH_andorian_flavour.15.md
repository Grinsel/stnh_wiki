# Andor seizes former colony

- **Type:** Event
- **ID:** `STH_andorian_flavour.15`
- **Listed in:** [Events > STH_andorian_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-andorian-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_andorian_flavour&selectedEvent=STH_andorian_flavour.15](https://www.stnewhorizons.org/events.html?namespace=STH_andorian_flavour&selectedEvent=STH_andorian_flavour.15)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_andorian_flavour` (faction: andorian, category: misc, 31 events)
- **Title:** Andor seizes former colony (text key `STH_andorian_flavour.15.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `ROOT`
- **Picture:** `sth_GFX_evt_andor_weytahn_2` ([image](https://www.stnewhorizons.org/pictures/andor_weytahn2.webp))
- **Source file:** `STH_andorian_flavour_events.txt`

## Description

In a bold move the Andorian Imperial Guard have laid seize to the Vulcan world of Paan Mokar, which was once known as Weytahn and a former Andorian Colony.

It remains to be seen how the Vulcan's respond to this act.

## Trigger Conditions

The event can only fire if:

- **None of these:**
  - Country flag *"vulcan_high_command"* is set
  - Country flag *"andorian_empire"* is set

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `sth_understood`

## Triggered By (1)

Events that fire this event:

- [Andorian troops on Paan Mokar](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.14.md) (`STH_andorian_flavour.14`) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 25 events linked by triggering. Chain start: [`STH_andorian_flavour.10`](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.10.md); this event is at depth 5.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_andorian_flavour.10`](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.10.md)
- depth 1: [Weytahn](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.11.md) (`STH_andorian_flavour.11`)
- depth 2: [Incoming Message from Andorian Empire](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.12.md) (`STH_andorian_flavour.12`)
- depth 3: [Weytahn request rejected](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.13.md) (`STH_andorian_flavour.13`)
- depth 4: [Andorian troops on Paan Mokar](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.14.md) (`STH_andorian_flavour.14`)
- depth 5: [Andor seizes former colony](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.15.md) (`STH_andorian_flavour.15`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
