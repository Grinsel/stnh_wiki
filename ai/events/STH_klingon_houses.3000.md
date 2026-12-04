# STH_klingon_houses.3000

- **Type:** Event
- **ID:** `STH_klingon_houses.3000`
- **Listed in:** [Events > STH_klingon_houses](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-houses.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_houses&selectedEvent=STH_klingon_houses.3000](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_houses&selectedEvent=STH_klingon_houses.3000)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_klingon_houses` (faction: klingon, category: misc, 88 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_klingon_houses.txt`

## Trigger Conditions

The event can only fire if:

- Country flag *"klingon_empire"* is set
- **None of these:**
  - Country flag *"federation_integration_kdf_great_houses_integrate"* is set
  - Country flag *"federation_integration_kdf_great_houses_pirate"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Randomly choose one of:**
  - **30:**
  - **10:**
    - Trigger event [STH_klingon_houses.3010](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.3010.md) after 30 days (random delay up to 40 days)
  - **10:**
    - Trigger event [STH_klingon_houses.3015](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.3015.md) after 30 days (random delay up to 40 days)
  - **10:**
    - Trigger event [STH_klingon_houses.3016](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.3016.md) after 30 days (random delay up to 40 days)
  - **10:**
    - Trigger event [STH_klingon_houses.3020](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.3020.md) after 30 days (random delay up to 40 days)
  - **10:**
    - Trigger event [STH_klingon_houses.3025](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.3025.md) after 30 days (random delay up to 40 days)
  - **15:**
    - Trigger event [STH_klingon_houses.3030](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.3030.md) after 30 days (random delay up to 40 days)
  - **15:**
    - Trigger event [STH_klingon_houses.3031](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.3031.md) after 30 days (random delay up to 40 days)
  - **10:**
    - Trigger event [STH_klingon_houses.3032](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.3032.md) after 30 days (random delay up to 40 days)
  - **5:**
    - Trigger event [STH_klingon_houses.3026](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.3026.md) after 30 days (random delay up to 40 days)
  - **3:**
    - Trigger event [STH_klingon_houses.3027](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.3027.md) after 30 days (random delay up to 40 days)

## Triggered By (1)

Events that fire this event:

- [`STH_klingon_houses.2999`](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.2999.md) - via its own effects (not a specific option)

## Triggers (10)

Events this event fires:

- [Klingon House Politics](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.3010.md) (`STH_klingon_houses.3010`) - from the event's own effects (not a specific option)
- [Klingon House Politics](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.3015.md) (`STH_klingon_houses.3015`) - from the event's own effects (not a specific option)
- [Klingon House Politics](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.3016.md) (`STH_klingon_houses.3016`) - from the event's own effects (not a specific option)
- [Klingon House Politics](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.3020.md) (`STH_klingon_houses.3020`) - from the event's own effects (not a specific option)
- [Klingon House Politics](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.3025.md) (`STH_klingon_houses.3025`) - from the event's own effects (not a specific option)
- [Klingon House Politics](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.3026.md) (`STH_klingon_houses.3026`) - from the event's own effects (not a specific option)
- [Klingon House Politics](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.3027.md) (`STH_klingon_houses.3027`) - from the event's own effects (not a specific option)
- [Klingon House Politics](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.3030.md) (`STH_klingon_houses.3030`) - from the event's own effects (not a specific option)
- [Klingon House Politics](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.3031.md) (`STH_klingon_houses.3031`) - from the event's own effects (not a specific option)
- [Klingon House Politics](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.3032.md) (`STH_klingon_houses.3032`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 46 events linked by triggering. Chain start: [High Stewardship within the Empire](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.300.md) (`STH_klingon_houses.300`); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [High Stewardship within the Empire](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.300.md) (`STH_klingon_houses.300`)
- depth 1: [`STH_klingon_mechanics_new.400`](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.400.md)
- depth 2: [Klingon House Politics](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.3025.md) (`STH_klingon_houses.3025`)
- depth 3: [`STH_klingon_houses.3000`](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.3000.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
