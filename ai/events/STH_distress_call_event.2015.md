# Distress Call

- **Type:** Event
- **ID:** `STH_distress_call_event.2015`
- **Listed in:** [Events > STH_distress_call_event](https://www.stnewhorizons.org/ai/events/groups/sth-distress-call-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_distress_call_event&selectedEvent=STH_distress_call_event.2015](https://www.stnewhorizons.org/events.html?namespace=STH_distress_call_event&selectedEvent=STH_distress_call_event.2015)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_distress_call_event` (faction: generic, category: misc, 43 events)
- **Title:** Distress Call (text key `STH_distress_call_event.2015.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `sth_GFX_evt_starfleetVoyager` ([image](https://www.stnewhorizons.org/pictures/starfleetVoyager.webp))
- **Source file:** `STH_distress_call_event.txt`

## Description (8 variants)

The event text has 8 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 8

The attempt to transport a boarding party through the wormhole to the Voyager has failed.

While a handful of soldiers were successfully beamed to key locations aboard the Starfleet vessel, an anti-verteron pulse aimed into the wormhole by the Voyager's main deflector destroyed the passage before numbers sufficient to ensure the capture of the vessel had been conveyed.

The fate of the boarding party may remain unknown for several decades.

**Condition** (this text is used if):

- **The owner:**
  - Country flag *"eyeOfTheNeedle_Voyager"* is set
  - **For any relation where:**
    - Is Any Starfleet Empire: **yes**

## Description variant 2 of 8

The attempt to transport a boarding party through the wormhole to the Voyager has failed.

While a handful of soldiers were successfully beamed to key locations aboard the 'Starfleet' vessel, an anti-verteron pulse aimed into the wormhole by the Voyager's main deflector destroyed the passage before numbers sufficient to ensure the capture of the vessel had been conveyed.

The fate of the boarding party may remain unknown for several decades.

**Condition** (this text is used if):

- **The owner:**
  - Country flag *"eyeOfTheNeedle_Voyager"* is set
  - **None of the following:**
    - **For any relation where:**
      - Is Any Starfleet Empire: **yes**

## Description variant 3 of 8

The attempt to transport a boarding party through the wormhole to the Equinox has failed.

While a handful of soldiers were successfully beamed to key locations aboard the Starfleet vessel, an anti-verteron pulse aimed into the wormhole by the Equinox's main deflector destroyed the passage before numbers sufficient to ensure the capture of the vessel had been conveyed.

The fate of the boarding party may remain unknown for several decades.

**Condition** (this text is used if):

- **The owner:**
  - Country flag *"eyeOfTheNeedle_Equinox"* is set
  - **For any relation where:**
    - Is Any Starfleet Empire: **yes**

## Description variant 4 of 8

The attempt to transport a boarding party through the wormhole to the Equinox has failed.

While a handful of soldiers were successfully beamed to key locations aboard the 'Starfleet' vessel, an anti-verteron pulse aimed into the wormhole by the Equinox's main deflector destroyed the passage before numbers sufficient to ensure the capture of the vessel had been conveyed.

The fate of the boarding party may remain unknown for several decades.

**Condition** (this text is used if):

- **The owner:**
  - Country flag *"eyeOfTheNeedle_Equinox"* is set
  - **None of the following:**
    - **For any relation where:**
      - Is Any Starfleet Empire: **yes**

## Description variant 5 of 8

The attempt to transport a boarding party through the wormhole to the Val Jean has failed.

While a handful of soldiers were successfully beamed to key locations aboard the Maquis vessel, an anti-verteron pulse aimed into the wormhole by the Val Jean's main deflector destroyed the passage before numbers sufficient to ensure the capture of the vessel had been conveyed.

The fate of the boarding party may remain unknown for several decades.

**Condition** (this text is used if):

- **The owner:**
  - Country flag *"eyeOfTheNeedle_ValJean"* is set
  - **For any relation where:**
    - Country flag *"maquisRebels"* is set

## Description variant 6 of 8

The attempt to transport a boarding party through the wormhole to the Val Jean has failed.

While a handful of soldiers were successfully beamed to key locations aboard the 'Maquis' vessel, an anti-verteron pulse aimed into the wormhole by the Val Jean's main deflector destroyed the passage before numbers sufficient to ensure the capture of the vessel had been conveyed.

The fate of the boarding party may remain unknown for several decades.

**Condition** (this text is used if):

- **The owner:**
  - Country flag *"eyeOfTheNeedle_ValJean"* is set
  - **None of the following:**
    - **For any relation where:**
      - Country flag *"maquisRebels"* is set

## Description variant 7 of 8

The attempt to transport a boarding party through the wormhole to the Vetar has failed.

While a handful of soldiers were successfully beamed to key locations aboard the Cardassian vessel, an anti-verteron pulse aimed into the wormhole by the Vetar's main deflector destroyed the passage before numbers sufficient to ensure the capture of the vessel had been conveyed.

The fate of the boarding party may remain unknown for several decades.

**Condition** (this text is used if):

- **The owner:**
  - Country flag *"eyeOfTheNeedle_Vetar"* is set
  - **For any relation where:**
    - Is Cardassia Story Empire: **yes**

## Description variant 8 of 8

The attempt to transport a boarding party through the wormhole to the Vetar has failed.

While a handful of soldiers were successfully beamed to key locations aboard the 'Cardassian' vessel, an anti-verteron pulse aimed into the wormhole by the Vetar's main deflector destroyed the passage before numbers sufficient to ensure the capture of the vessel had been conveyed.

The fate of the boarding party may remain unknown for several decades.

**Condition** (this text is used if):

- **The owner:**
  - Country flag *"eyeOfTheNeedle_Vetar"* is set
  - **None of the following:**
    - **For any relation where:**
      - Is Cardassia Story Empire: **yes**

## Options (1)

1. Unfortunate.

## Option 1 of 1: Unfortunate.

Button text key: `STH_distress_call_event.2015.a`

### Effects

- ***Behind the scenes:***
  - Destroy Ambient Object: Event Target:EyeOfTheNeedleWormhole

## Triggered By (1)

Events that fire this event:

- [Distress Call](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.2011.md) (`STH_distress_call_event.2011`) - via option 2 "Attempt to hijack the ship."

## Event Chain

Part of a chain of 13 events linked by triggering. Chain start: [Distress Call](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.2001.md) (`STH_distress_call_event.2001`); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Distress Call](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.2001.md) (`STH_distress_call_event.2001`)
- depth 1: [Distress Call](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.2010.md) (`STH_distress_call_event.2010`)
- depth 2: [Distress Call](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.2011.md) (`STH_distress_call_event.2011`)
- depth 3: [Distress Call](https://www.stnewhorizons.org/ai/events/STH_distress_call_event.2015.md) (`STH_distress_call_event.2015`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
