# \[From.GetName\] Complications

- **Type:** Event
- **ID:** `STH_disease.101`
- **Listed in:** [Events > STH_disease](https://www.stnewhorizons.org/ai/events/groups/sth-disease.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_disease&selectedEvent=STH_disease.101](https://www.stnewhorizons.org/events.html?namespace=STH_disease&selectedEvent=STH_disease.101)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_disease` (faction: generic, category: misc, 46 events)
- **Title:** \[From.GetName\] Complications (text key `STH_disease.101.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_starfleetDoctor` ([image](https://www.stnewhorizons.org/pictures/starfleetDoctor.webp))
- **Source file:** `STH_disease_events.txt`

## Description

Several years after having been diagnosed with a structural defect in \[From.GetHerHis\] parietal lobe, \[From.GetName\] has been diagnosed with Irumodic Syndrome.

Being a degenerative neurological disorder that triggers deterioration of the synaptic pathways, the condition causes confusion, delusions, and eventually death.

While still capable of performing \[From.GetHerHis\] duties, eventually \[From.GetName\] may be forced to retire as \[From.GetHerHis\] situation deteriorates.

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

Button text key: `STH_disease.101.irumodic`

### Effects

- **Exclusive Trigger:**
  - **The source:**
    - Leader flag *"irumodicSyndrome"* is set
- **The source:**
  - Gain trait: **Irumodic Syndrome**
- ***Behind the scenes:***
  - Trigger event [STH_disease.102](https://www.stnewhorizons.org/ai/events/STH_disease.102.md) after 1440 days (random delay up to 720 days)

### Triggers events

- [\[From.GetName\] Retires](https://www.stnewhorizons.org/ai/events/STH_disease.102.md) (`STH_disease.102`)

## Option 2 of 2: Unfortunate.

Button text key: `STH_disease.101.z`

## Triggered By (1)

Events that fire this event:

- [\[From.GetName\] Diagnosed](https://www.stnewhorizons.org/ai/events/STH_disease.100.md) (`STH_disease.100`) - via option 6 "Unfortunate."

## Triggers (1)

Events this event fires:

- [\[From.GetName\] Retires](https://www.stnewhorizons.org/ai/events/STH_disease.102.md) (`STH_disease.102`) - from option 1

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [`STH_disease.1`](https://www.stnewhorizons.org/ai/events/STH_disease.1.md); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_disease.1`](https://www.stnewhorizons.org/ai/events/STH_disease.1.md)
- depth 1: [\[From.GetName\] Diagnosed](https://www.stnewhorizons.org/ai/events/STH_disease.100.md) (`STH_disease.100`)
- depth 2: [\[From.GetName\] Complications](https://www.stnewhorizons.org/ai/events/STH_disease.101.md) (`STH_disease.101`) <- **this event**
- depth 3: [\[From.GetName\] Retires](https://www.stnewhorizons.org/ai/events/STH_disease.102.md) (`STH_disease.102`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
