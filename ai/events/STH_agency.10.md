# STH_agency.10

- **Type:** Event
- **ID:** `STH_agency.10`
- **Listed in:** [Events > STH_agency](https://www.stnewhorizons.org/ai/events/groups/sth-agency.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_agency&selectedEvent=STH_agency.10](https://www.stnewhorizons.org/events.html?namespace=STH_agency&selectedEvent=STH_agency.10)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_agency` (faction: generic, category: misc, 41 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_agency_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Set Secondment Flags: **yes**
- **Create a new country:**
  - Name: Interspecies Medical Exchange
  - Type: Agency
  - Authority: Agency
  - Civics: Root
  - Species: Root
  - Auto Delete: **no**
  - **Flag:**
    - **Icon:**
      - Category: Trek
      - File: Interspecies Medical Exchange.Dds
    - **Background:**
      - Category: Backgrounds
      - File: 00 Solid.Dds
    - **Colors:**
      - blue
      - black
      - null
      - null
  - Ethos: Root
  - Ignore Initial Colony Error: **yes**
  - **Effect:**
    - Remember this globally as target *"interspecies_medical_exchange"*
    - Set country flag *"interspecies_medical_exchange"*
    - Establish Communications No Message: Root
    - Assign leader: The source
- Set country flag *"IME_member"*
- Trigger event [STH_agency.50](https://www.stnewhorizons.org/ai/events/STH_agency.50.md) after 7 days (random delay up to 3 days)

## Triggered By (3)

Events that fire this event:

- [Interspecies Medical Exchange](https://www.stnewhorizons.org/ai/events/STH_agency.1.md) (`STH_agency.1`) - via option 1 "Fund the Interspecies Medical Exchange."
- [Interspecies Medical Exchange](https://www.stnewhorizons.org/ai/events/STH_agency.2.md) (`STH_agency.2`) - via option 1 "Fund the Interspecies Medical Exchange."
- [Interspecies Medical Exchange](https://www.stnewhorizons.org/ai/events/STH_agency.3.md) (`STH_agency.3`) - via option 1 "Fund the Interspecies Medical Exchange."

## Triggers (1)

Events this event fires:

- [Interspecies Medical Exchange](https://www.stnewhorizons.org/ai/events/STH_agency.50.md) (`STH_agency.50`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 10.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md)
- depth 4: [USS Titan NCC-1777 Commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.528.md) (`STH_shipyards.528`)
- depth 5: [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.30.md) (`STH_shipyards.30`)
- depth 6: [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.29.md) (`STH_shipyards.29`)
- depth 7: [Advanced Starship Design Bureau](https://www.stnewhorizons.org/ai/events/STH_shipyards.10.md) (`STH_shipyards.10`)
- depth 8: [Advance Diplomacy Menu](https://www.stnewhorizons.org/ai/events/STH_policy.999.md) (`STH_policy.999`)
- depth 9: [Interspecies Medical Exchange](https://www.stnewhorizons.org/ai/events/STH_agency.50.md) (`STH_agency.50`)
- depth 10: [`STH_agency.10`](https://www.stnewhorizons.org/ai/events/STH_agency.10.md) <- **this event**

## Flags set by this event

`IME_member`, `interspecies_medical_exchange`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
