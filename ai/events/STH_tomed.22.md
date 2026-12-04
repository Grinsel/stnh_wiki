# Klingon aid

- **Type:** Event
- **ID:** `STH_tomed.22`
- **Listed in:** [Events > STH_tomed](https://www.stnewhorizons.org/ai/events/groups/sth-tomed.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_tomed&selectedEvent=STH_tomed.22](https://www.stnewhorizons.org/events.html?namespace=STH_tomed&selectedEvent=STH_tomed.22)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_tomed` (faction: romulan, category: misc, 45 events)
- **Title:** Klingon aid (text key `STH_tomed.22.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `romulan_room` ([image](https://www.stnewhorizons.org/pictures/romulan_room.webp))
- **Source file:** `STH_tomed_incident_events.txt`

## Description

Greetings President \[Root.GetRulerName\], I bring you aid from your friends in the Klingon Empire. We are aware of the cowardly attack against you by the Romulans and we offer you our warriors, who are eager to taste Romulan blood.

Give us the word and we shall strike.

## Options (1)

1. Thank you.

## Option 1 of 1: Thank you.

Button text key: `STH_tomed.22.a`

### Effects

- Apply opinion modifier *"opinion_aided_us_in_battle"* towards Target "klingon empire"
- **Pick a random country:**
  - **Where:**
    - Country flag *"united_federation_of_planets"* is set
  - Trigger event [STH_tomed.23](https://www.stnewhorizons.org/ai/events/STH_tomed.23.md) after 2 days

### Triggers events

- [Starfleet Security Meeting](https://www.stnewhorizons.org/ai/events/STH_tomed.23.md) (`STH_tomed.23`)

## Triggered By (1)

Events that fire this event:

- [Romulus attacks the Federation](https://www.stnewhorizons.org/ai/events/STH_tomed.21.md) (`STH_tomed.21`) - via option 1 "Promise them aid.", option 2 "Promise them aid."

## Triggers (1)

Events this event fires:

- [Starfleet Security Meeting](https://www.stnewhorizons.org/ai/events/STH_tomed.23.md) (`STH_tomed.23`) - from option 1

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 10.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md)
- depth 4: [Tal Shiar Report](https://www.stnewhorizons.org/ai/events/STH_tomed.2.md) (`STH_tomed.2`)
- depth 5: [Starfleet Security Report](https://www.stnewhorizons.org/ai/events/STH_tomed.3.md) (`STH_tomed.3`)
- depth 6: [Federation provocation](https://www.stnewhorizons.org/ai/events/STH_tomed.11.md) (`STH_tomed.11`)
- depth 7: [The Tomed Incident](https://www.stnewhorizons.org/ai/events/STH_tomed.16.md) (`STH_tomed.16`)
- depth 8: [`STH_tomed.20`](https://www.stnewhorizons.org/ai/events/STH_tomed.20.md)
- depth 9: [Romulus attacks the Federation](https://www.stnewhorizons.org/ai/events/STH_tomed.21.md) (`STH_tomed.21`)
- depth 10: [Klingon aid](https://www.stnewhorizons.org/ai/events/STH_tomed.22.md) (`STH_tomed.22`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
