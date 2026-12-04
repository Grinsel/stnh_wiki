# STH_tomed.54

- **Type:** Event
- **ID:** `STH_tomed.54`
- **Listed in:** [Events > STH_tomed](https://www.stnewhorizons.org/ai/events/groups/sth-tomed.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_tomed&selectedEvent=STH_tomed.54](https://www.stnewhorizons.org/events.html?namespace=STH_tomed&selectedEvent=STH_tomed.54)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_tomed` (faction: romulan, category: misc, 45 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_tomed_incident_events.txt`

## Trigger Conditions

The event can only fire if:

- Country flag *"romulan_star_empire"* is set
- **Not:** Is at war with Target "united federation of planets"

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"romulan_tomed_incident_discovered_cloaking"*
- **Pick a random owned leader:**
  - **Where:**
    - Has trait **Tal Shiar Operative**
  - +150 Add Experience
- Gain Unity -35
- Apply opinion modifier *"opinion_outraged"* towards Target "united federation of planets"
- **Target "united federation of planets":**
  - Trigger event [STH_tomed.8](https://www.stnewhorizons.org/ai/events/STH_tomed.8.md) after 2 days

## Triggered By (1)

Events that fire this event:

- [Federation Backs Down](https://www.stnewhorizons.org/ai/events/STH_tomed.5.md) (`STH_tomed.5`) - via option 3 "Send in the Tal Shiar."

## Triggers (1)

Events this event fires:

- [Transmission From Romulus](https://www.stnewhorizons.org/ai/events/STH_tomed.8.md) (`STH_tomed.8`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 7.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md)
- depth 4: [Tal Shiar Report](https://www.stnewhorizons.org/ai/events/STH_tomed.2.md) (`STH_tomed.2`)
- depth 5: [Starfleet Security Report](https://www.stnewhorizons.org/ai/events/STH_tomed.3.md) (`STH_tomed.3`)
- depth 6: [Federation Backs Down](https://www.stnewhorizons.org/ai/events/STH_tomed.5.md) (`STH_tomed.5`)
- depth 7: [`STH_tomed.54`](https://www.stnewhorizons.org/ai/events/STH_tomed.54.md) <- **this event**

## Flags set by this event

`romulan_tomed_incident_discovered_cloaking`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
