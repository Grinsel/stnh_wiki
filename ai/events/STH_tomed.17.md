# The Tomed Incident

- **Type:** Event
- **ID:** `STH_tomed.17`
- **Listed in:** [Events > STH_tomed](https://www.stnewhorizons.org/ai/events/groups/sth-tomed.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_tomed&selectedEvent=STH_tomed.17](https://www.stnewhorizons.org/events.html?namespace=STH_tomed&selectedEvent=STH_tomed.17)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_tomed` (faction: romulan, category: misc, 45 events)
- **Title:** The Tomed Incident (text key `STH_tomed.17.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_romulan_attack` ([image](https://www.stnewhorizons.org/pictures/romulan_attack.webp))
- **Source file:** `STH_tomed_incident_events.txt`

## Description

The commander of our fleet has reported in and we are pleased to announce that they have delivered a crippling blow against the Federation. The world that mocked us has been rendered nothing but ashes.

Justice has been delivered by the swift hand of the raptor.

## Options (1)

1. Excellent.

## Option 1 of 1: Excellent.

Button text key: `STH_tomed.17.a`

### Effects

- ***Behind the scenes:***
  - **Pick a random country:**
    - **Where:**
      - Country flag *"romulan_tomed_country"* is set
    - Destroy country: yes

## Triggered By (1)

Events that fire this event:

- [`STH_tomed.15`](https://www.stnewhorizons.org/ai/events/STH_tomed.15.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 9.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md)
- depth 4: [Tal Shiar Report](https://www.stnewhorizons.org/ai/events/STH_tomed.2.md) (`STH_tomed.2`)
- depth 5: [Starfleet Security Report](https://www.stnewhorizons.org/ai/events/STH_tomed.3.md) (`STH_tomed.3`)
- depth 6: [Federation provocation](https://www.stnewhorizons.org/ai/events/STH_tomed.11.md) (`STH_tomed.11`)
- depth 7: [The Tomed Incident](https://www.stnewhorizons.org/ai/events/STH_tomed.16.md) (`STH_tomed.16`)
- depth 8: [`STH_tomed.15`](https://www.stnewhorizons.org/ai/events/STH_tomed.15.md)
- depth 9: [The Tomed Incident](https://www.stnewhorizons.org/ai/events/STH_tomed.17.md) (`STH_tomed.17`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
