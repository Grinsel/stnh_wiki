# \[From.GetName\] Retires

- **Type:** Event
- **ID:** `STH_disease.102`
- **Listed in:** [Events > STH_disease](https://www.stnewhorizons.org/ai/events/groups/sth-disease.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_disease&selectedEvent=STH_disease.102](https://www.stnewhorizons.org/events.html?namespace=STH_disease&selectedEvent=STH_disease.102)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_disease` (faction: generic, category: misc, 46 events)
- **Title:** \[From.GetName\] Retires (text key `STH_disease.102.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_starfleetDoctor` ([image](https://www.stnewhorizons.org/pictures/starfleetDoctor.webp))
- **Source file:** `STH_disease_events.txt`

## Description

Having lived with Irumodic Syndrome for some time now, it has become apparent that \[From.GetName\] is no longer able to perform \[From.GetHerHis\] duties.

As \[From.GetSheHe\] plans to retire, the \[Root.GetName\] celebrates \[From.GetHerHis\] service.

## Trigger Conditions

The event can only fire if:

- The source exists
- **None of the following:**
  - **Any Pool Leader:**
    - Is the same as The root scope -> The source
- Is not an Assimilator
- Is Infester: **no**

## Options (2)

1. Unfortunate.
2. Unfortunate.

## Option 1 of 2: Unfortunate.

Button text key: `STH_disease.102.irumodic`

### Effects

- **Exclusive Trigger:**
  - **The source:**
    - Leader flag *"irumodicSyndrome"* is set
- **The source:**
  - Unassign leader
  - Recruitable: **no**

## Option 2 of 2: Unfortunate.

Button text key: `STH_disease.102.z`

## Triggered By (1)

Events that fire this event:

- [\[From.GetName\] Complications](https://www.stnewhorizons.org/ai/events/STH_disease.101.md) (`STH_disease.101`) - via option 1 "Unfortunate."

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [`STH_disease.1`](https://www.stnewhorizons.org/ai/events/STH_disease.1.md); this event is at depth 3.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_disease.1`](https://www.stnewhorizons.org/ai/events/STH_disease.1.md)
- depth 1: [\[From.GetName\] Diagnosed](https://www.stnewhorizons.org/ai/events/STH_disease.100.md) (`STH_disease.100`)
- depth 2: [\[From.GetName\] Complications](https://www.stnewhorizons.org/ai/events/STH_disease.101.md) (`STH_disease.101`)
- depth 3: [\[From.GetName\] Retires](https://www.stnewhorizons.org/ai/events/STH_disease.102.md) (`STH_disease.102`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
