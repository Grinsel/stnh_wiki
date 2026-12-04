# Federation Cloaking Technology

- **Type:** Event
- **ID:** `STH_tomed.6`
- **Listed in:** [Events > STH_tomed](https://www.stnewhorizons.org/ai/events/groups/sth-tomed.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_tomed&selectedEvent=STH_tomed.6](https://www.stnewhorizons.org/events.html?namespace=STH_tomed&selectedEvent=STH_tomed.6)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_tomed` (faction: romulan, category: misc, 45 events)
- **Title:** Federation Cloaking Technology (text key `STH_tomed.6.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_talShiar` ([image](https://www.stnewhorizons.org/pictures/talShiar.webp))
- **Source file:** `STH_tomed_incident_events.txt`

## Description

Our Tal Shiar operatives have completed their assignment and bring back troubling news.

It seems that the Federation scientists have made a significant breakthrough in Cloaking Technology. This technology has given us an advantage over the Federation for many years now and the fact they are now actively progressing this line of research is a direct threat against the Empire!

We cannot let this threat to our territory remain unchallenged.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - Set country flag *"romulan_tomed_incident_discovered_cloaking"*

## Options (2)

1. Confront them.
2. We cannot confront them at this time.

## Option 1 of 2: Confront them.

Button text key: `STH_tomed.6.a`

### Effects

- **The fleet:**
  - **The leader:**
    - +150 Add Experience
- **The owner:**
  - Gain Unity -35
  - Apply opinion modifier *"opinion_outraged"* towards Target "united federation of planets"
- **Pick a random country:**
  - **Where:**
    - Country flag *"united_federation_of_planets"* is set
  - Trigger event [STH_tomed.8](https://www.stnewhorizons.org/ai/events/STH_tomed.8.md) after 2 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 10`

### Triggers events

- [Transmission From Romulus](https://www.stnewhorizons.org/ai/events/STH_tomed.8.md) (`STH_tomed.8`)

## Option 2 of 2: We cannot confront them at this time.

Button text key: `STH_tomed.6.b`

### Effects

- **The owner:**
  - **The leader:**
    - +150 Add Experience

## Triggers (1)

Events this event fires:

- [Transmission From Romulus](https://www.stnewhorizons.org/ai/events/STH_tomed.8.md) (`STH_tomed.8`) - from option 1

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
- depth 7: [Reponse from Starfleet Command](https://www.stnewhorizons.org/ai/events/STH_tomed.9.md) (`STH_tomed.9`)
- depth 8: [Transmission From Romulus](https://www.stnewhorizons.org/ai/events/STH_tomed.8.md) (`STH_tomed.8`)
- depth 9: [Federation Cloaking Technology](https://www.stnewhorizons.org/ai/events/STH_tomed.6.md) (`STH_tomed.6`) <- **this event**

## Flags set by this event

`romulan_tomed_incident_discovered_cloaking`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
