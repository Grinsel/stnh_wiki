# Distress Call

- **Type:** Event
- **ID:** `STH_distress_call_event.2012`
- **Listed in:** [Events > STH_distress_call_event](https://www.stnewhorizons.org/ai/events/groups/sth-distress-call-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_distress_call_event&selectedEvent=STH_distress_call_event.2012](https://www.stnewhorizons.org/events.html?namespace=STH_distress_call_event&selectedEvent=STH_distress_call_event.2012)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_distress_call_event` (faction: generic, category: misc, 43 events)
- **Title:** Distress Call (text key `STH_distress_call_event.2012.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `sth_GFX_evt_starfleetVoyager` ([image](https://www.stnewhorizons.org/pictures/starfleetVoyager.webp))
- **Source file:** `STH_distress_call_event.txt`

## Description (8 variants)

The event text has 8 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 8

After a number of bio-cylinders failed to rematerialise board the Voyager, efforts to enable a successful transport through the wormhole seemed days not hours away from being realised.

Unfortunately the effect of the transporter beams used during the first few trials triggered a cascading anti-verteron flare within the wormhole itself. Over the course of a few minutes the passage dissipated in a burst of neutrinos, ending communications between the \[Root.GetFleetName\] and the Voyager permanently.

**Condition** (this text is used if):

- **The owner:**
  - Country flag *"eyeOfTheNeedle_Voyager"* is set
  - **For any relation where:**
    - Is Any Starfleet Empire: **yes**

## Description variant 2 of 8

After a number of bio-cylinders failed to rematerialise board the Voyager, efforts to enable a successful transport through the wormhole seemed days not hours away from being realised.

Unfortunately the effect of the transporter beams used during the first few trials triggered a cascading anti-verteron flare within the wormhole itself. Over the course of a few minutes the passage dissipated in a burst of neutrinos, ending communications between the \[Root.GetFleetName\] and the Voyager permanently.

**Condition** (this text is used if):

- **The owner:**
  - Country flag *"eyeOfTheNeedle_Voyager"* is set
  - **None of the following:**
    - **For any relation where:**
      - Is Any Starfleet Empire: **yes**

## Description variant 3 of 8

After a number of bio-cylinders failed to rematerialise board the Equinox, efforts to enable a successful transport through the wormhole seemed days not hours away from being realised.

Unfortunately the effect of the transporter beams used during the first few trials triggered a cascading anti-verteron flare within the wormhole itself. Over the course of a few minutes the passage dissipated in a burst of neutrinos, ending communications between the \[Root.GetFleetName\] and the Equinox permanently.

**Condition** (this text is used if):

- **The owner:**
  - Country flag *"eyeOfTheNeedle_Equinox"* is set
  - **For any relation where:**
    - Is Any Starfleet Empire: **yes**

## Description variant 4 of 8

After a number of bio-cylinders failed to rematerialise board the Equinox, efforts to enable a successful transport through the wormhole seemed days not hours away from being realised.

Unfortunately the effect of the transporter beams used during the first few trials triggered a cascading anti-verteron flare within the wormhole itself. Over the course of a few minutes the passage dissipated in a burst of neutrinos, ending communications between the \[Root.GetFleetName\] and the Equinox permanently.

**Condition** (this text is used if):

- **The owner:**
  - Country flag *"eyeOfTheNeedle_Equinox"* is set
  - **None of the following:**
    - **For any relation where:**
      - Is Any Starfleet Empire: **yes**

## Description variant 5 of 8

After a number of bio-cylinders failed to rematerialise board the Val Jean, efforts to enable a successful transport through the wormhole seemed days not hours away from being realised.

Unfortunately the effect of the transporter beams used during the first few trials triggered a cascading anti-verteron flare within the wormhole itself. Over the course of a few minutes the passage dissipated in a burst of neutrinos, ending communications between the \[Root.GetFleetName\] and the Val Jean permanently.

**Condition** (this text is used if):

- **The owner:**
  - Country flag *"eyeOfTheNeedle_ValJean"* is set
  - **For any relation where:**
    - Country flag *"maquisRebels"* is set

## Description variant 6 of 8

After a number of bio-cylinders failed to rematerialise board the Val Jean, efforts to enable a successful transport through the wormhole seemed days not hours away from being realised.

Unfortunately the effect of the transporter beams used during the first few trials triggered a cascading anti-verteron flare within the wormhole itself. Over the course of a few minutes the passage dissipated in a burst of neutrinos, ending communications between the \[Root.GetFleetName\] and the Val Jean permanently.

**Condition** (this text is used if):

- **The owner:**
  - Country flag *"eyeOfTheNeedle_ValJean"* is set
  - **None of the following:**
    - **For any relation where:**
      - Country flag *"maquisRebels"* is set

## Description variant 7 of 8

After a number of bio-cylinders failed to rematerialise board the Vetar, efforts to enable a successful transport through the wormhole seemed days not hours away from being realised.

Unfortunately the effect of the transporter beams used during the first few trials triggered a cascading anti-verteron flare within the wormhole itself. Over the course of a few minutes the passage dissipated in a burst of neutrinos, ending communications between the \[Root.GetFleetName\] and the Vetar permanently.

**Condition** (this text is used if):

- **The owner:**
  - Country flag *"eyeOfTheNeedle_Vetar"* is set
  - **For any relation where:**
    - Is Cardassia Story Empire: **yes**

## Description variant 8 of 8

After a number of bio-cylinders failed to rematerialise board the Vetar, efforts to enable a successful transport through the wormhole seemed days not hours away from being realised.

Unfortunately the effect of the transporter beams used during the first few trials triggered a cascading anti-verteron flare within the wormhole itself. Over the course of a few minutes the passage dissipated in a burst of neutrinos, ending communications between the \[Root.GetFleetName\] and the Vetar permanently.

**Condition** (this text is used if):

- **The owner:**
  - Country flag *"eyeOfTheNeedle_Vetar"* is set
  - **None of the following:**
    - **For any relation where:**
      - Is Cardassia Story Empire: **yes**

## Options (1)

1. Unfortunate.

## Option 1 of 1: Unfortunate.

Button text key: `STH_distress_call_event.2012.a`

### Effects

- **The owner:**
  - **Very Small Scaling Research Reward:**
    - Research Type: Physics Research
- **The owner:**
  - **Very Small Scaling Research Reward:**
    - Research Type: Society Research
- ***Behind the scenes:***
  - Destroy Ambient Object: Event Target:EyeOfTheNeedleWormhole

## Triggered By (1)

Events that fire this event:

- [Distress Call](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.2010.md) (`STH_distress_call_event.2010`) - via option 1 "Attempt the transport."

## Event Chain

Part of a chain of 13 events linked by triggering. Chain start: [Distress Call](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.2001.md) (`STH_distress_call_event.2001`); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Distress Call](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.2001.md) (`STH_distress_call_event.2001`)
- depth 1: [Distress Call](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.2010.md) (`STH_distress_call_event.2010`)
- depth 2: [Distress Call](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.2012.md) (`STH_distress_call_event.2012`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
