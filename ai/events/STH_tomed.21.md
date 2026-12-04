# Romulus attacks the Federation

- **Type:** Event
- **ID:** `STH_tomed.21`
- **Listed in:** [Events > STH_tomed](https://www.stnewhorizons.org/ai/events/groups/sth-tomed.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_tomed&selectedEvent=STH_tomed.21](https://www.stnewhorizons.org/events.html?namespace=STH_tomed&selectedEvent=STH_tomed.21)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_tomed` (faction: romulan, category: misc, 45 events)
- **Title:** Romulus attacks the Federation (text key `STH_tomed.21.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_romulan_attack` ([image](https://www.stnewhorizons.org/pictures/romulan_attack.webp))
- **Source file:** `STH_tomed_incident_events.txt`

## Description

Word has reached our ears that the Romulans have launched a cowardly attack against the United Federation of Planets, Many warriors will ask why this should concern us and we answer their recent actions at Khitomer have demonstrated a small degree of honour and this attack by those Romulan fools is cowardly and without honour.

Meaning many of our warriors feel we should aid them and many are just hungry for war.

## Options (3)

1. Promise them aid.
2. Promise them aid.
3. Let them defend themselves.

## Option 1 of 3: Promise them aid.

Button text key: `STH_tomed.21.a`

### Shows if

The option is only shown if:

- Is AI-controlled

### Effects

- **Pick a random country:**
  - **Where:**
    - Country flag *"united_federation_of_planets"* is set
  - Trigger event [STH_tomed.22](https://www.stnewhorizons.org/ai/events/STH_tomed.22.md) after 2 days

### Triggers events

- [Klingon aid](https://www.stnewhorizons.org/ai/events/STH_tomed.22.md) (`STH_tomed.22`)

## Option 2 of 3: Promise them aid.

Button text key: `STH_tomed.21.a`

### Shows if

The option is only shown if:

- Is AI-controlled

### Effects

- Apply opinion modifier *"opinion_aided_us_in_battle"* towards Target "united federation of planets"
- **Pick a random country:**
  - **Where:**
    - Country flag *"united_federation_of_planets"* is set
  - Trigger event [STH_tomed.22](https://www.stnewhorizons.org/ai/events/STH_tomed.22.md) after 2 days

### Triggers events

- [Klingon aid](https://www.stnewhorizons.org/ai/events/STH_tomed.22.md) (`STH_tomed.22`)

## Option 3 of 3: Let them defend themselves.

Button text key: `STH_tomed.21.b`

### Shows if

The option is only shown if:

- Is player-controlled

### Effects

- **Pick a random country:**
  - **Where:**
    - Country flag *"united_federation_of_planets"* is set
  - Trigger event [STH_tomed.24](https://www.stnewhorizons.org/ai/events/STH_tomed.24.md) after 2 days

### Triggers events

- [Starfleet Security Meeting](https://www.stnewhorizons.org/ai/events/STH_tomed.24.md) (`STH_tomed.24`)

## Triggered By (1)

Events that fire this event:

- [`STH_tomed.20`](https://www.stnewhorizons.org/ai/events/STH_tomed.20.md) - via its own effects (not a specific option)

## Triggers (2)

Events this event fires:

- [Klingon aid](https://www.stnewhorizons.org/ai/events/STH_tomed.22.md) (`STH_tomed.22`) - from option 1, option 2
- [Starfleet Security Meeting](https://www.stnewhorizons.org/ai/events/STH_tomed.24.md) (`STH_tomed.24`) - from option 3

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
- depth 8: [`STH_tomed.20`](https://www.stnewhorizons.org/ai/events/STH_tomed.20.md)
- depth 9: [Romulus attacks the Federation](https://www.stnewhorizons.org/ai/events/STH_tomed.21.md) (`STH_tomed.21`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
