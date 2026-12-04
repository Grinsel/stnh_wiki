# STH_tomed.20

- **Type:** Event
- **ID:** `STH_tomed.20`
- **Listed in:** [Events > STH_tomed](https://www.stnewhorizons.org/ai/events/groups/sth-tomed.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_tomed&selectedEvent=STH_tomed.20](https://www.stnewhorizons.org/events.html?namespace=STH_tomed&selectedEvent=STH_tomed.20)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_tomed` (faction: romulan, category: misc, 45 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** Yes
- **Source file:** `STH_tomed_incident_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - **For any country where:**
    - Country flag *"klingon_empire"* is set
    - **None of these:**
      - Is at war with Target "united federation of planets"
      - Is at war with Target "romulan star empire"
    - **Any one of:**
      - **Opinion Level:**
        - Who: Event Target:United Federation Of Planets
        - Level: at least good
      - **Opinion Level:**
        - Who: Event Target:Romulan Star Empire
        - Level: at most poor
      - **Has Opinion Modifier:**
        - Who: Event Target:United Federation Of Planets
        - Modifier: The Khitomer Accords
- **Then do:**
  - **Target "klingon empire":**
    - Trigger event [STH_tomed.21](https://www.stnewhorizons.org/ai/events/STH_tomed.21.md) after 2 days
- **Otherwise:**
  - **Pick a random country:**
    - **Where:**
      - Country flag *"united_federation_of_planets"* is set
    - Trigger event [STH_tomed.23](https://www.stnewhorizons.org/ai/events/STH_tomed.23.md) after 2 days

## Triggered By (4)

Events that fire this event:

- [`STH_tomed.15`](https://www.stnewhorizons.org/ai/events/STH_tomed.15.md) - via its own effects (not a specific option)
- [The Tomed Incident](https://www.stnewhorizons.org/ai/events/STH_tomed.16.md) (`STH_tomed.16`) - via its own effects (not a specific option)
- [The Tomed Incident](https://www.stnewhorizons.org/ai/events/STH_tomed.18.md) (`STH_tomed.18`) - via option 1 "We must decide our next move."
- [The Tomed Incident](https://www.stnewhorizons.org/ai/events/STH_tomed.55.md) (`STH_tomed.55`) - via its own effects (not a specific option)

## Triggers (2)

Events this event fires:

- [Romulus attacks the Federation](https://www.stnewhorizons.org/ai/events/STH_tomed.21.md) (`STH_tomed.21`) - from the event's own effects (not a specific option)
- [Starfleet Security Meeting](https://www.stnewhorizons.org/ai/events/STH_tomed.23.md) (`STH_tomed.23`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 8.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md)
- depth 4: [Tal Shiar Report](https://www.stnewhorizons.org/ai/events/STH_tomed.2.md) (`STH_tomed.2`)
- depth 5: [Starfleet Security Report](https://www.stnewhorizons.org/ai/events/STH_tomed.3.md) (`STH_tomed.3`)
- depth 6: [Federation provocation](https://www.stnewhorizons.org/ai/events/STH_tomed.11.md) (`STH_tomed.11`)
- depth 7: [The Tomed Incident](https://www.stnewhorizons.org/ai/events/STH_tomed.16.md) (`STH_tomed.16`)
- depth 8: [`STH_tomed.20`](https://www.stnewhorizons.org/ai/events/STH_tomed.20.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
