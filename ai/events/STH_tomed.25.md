# Incoming Message from Starfleet

- **Type:** Event
- **ID:** `STH_tomed.25`
- **Listed in:** [Events > STH_tomed](https://www.stnewhorizons.org/ai/events/groups/sth-tomed.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_tomed&selectedEvent=STH_tomed.25](https://www.stnewhorizons.org/events.html?namespace=STH_tomed&selectedEvent=STH_tomed.25)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_tomed` (faction: romulan, category: misc, 45 events)
- **Title:** Incoming Message from Starfleet (text key `STH_tomed.25.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_talShiar` ([image](https://www.stnewhorizons.org/pictures/talShiar.webp))
- **Source file:** `STH_tomed_incident_events.txt`

## Description (4 variants)

The event text has 4 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 4

We have been contacted by the Federation, backed by the Klingons, they wish to open talks with us in a bid to avoid a full-scale war.

They state that this is a chance to de-escalate the situation. This involvement from the Klingon Empire is an unwelcomed development...

## Description variant 2 of 4

We have been contacted by the Federation, they wish to open talks with us in a bid to avoid a full-scale war.

They state that this is a chance to de-escalate the situation.

## Description variant 3 of 4

We have been contacted by the Federation, backed by the Klingons, they wish to open talks with us in a bid to avoid a full-scale war.

They state that this is a chance to de-escalate the situation as well as discussing the future usage of the cloaking technology that they have been developing. This involvement from the Klingon Empire is an unwelcome development...

## Description variant 4 of 4

We have been contacted by the Federation, they wish to open talks with us in a bid to avoid a full-scale war.

They state that this is a chance to de-escalate the situation as well as to discuss the future usage of the cloaking technology that they have been developing.

## Options (2)

1. Agree to the talks.
2. It must be war.

## Option 1 of 2: Agree to the talks.

Button text key: `STH_tomed.25.a`

### Effects

- **Set Closed Borders:**
  - Who: Event Target:United Federation Of Planets
  - Status: **no**
  - +400 Forced
- ***Behind the scenes:***
  - **Target "united federation of planets":**
    - Trigger event [STH_tomed.28](https://www.stnewhorizons.org/ai/events/STH_tomed.28.md) after 1 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 10`
- **+20 priority**
- **+25 priority**

### Triggers events

- [The Treaty of Algeron](https://www.stnewhorizons.org/ai/events/STH_tomed.28.md) (`STH_tomed.28`)

## Option 2 of 2: It must be war.

Button text key: `STH_tomed.25.b`

### Shows if

The option is only shown if:

- Is player-controlled

### Effects

- **Declare War:**
  - **Target:** event_target:united_federation_of_planets
  - Attacker War Goal: Wg Demilitarisation
  - Name: Romulan-Federation Tomed Incident
- ***Behind the scenes:***
  - **Target "united federation of planets":**
    - Trigger event [STH_tomed.27](https://www.stnewhorizons.org/ai/events/STH_tomed.27.md) after 1 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 2`
- **+25 priority**

### Triggers events

- [War has been declared](https://www.stnewhorizons.org/ai/events/STH_tomed.27.md) (`STH_tomed.27`)

## Triggered By (2)

Events that fire this event:

- [Starfleet Security Meeting](https://www.stnewhorizons.org/ai/events/STH_tomed.23.md) (`STH_tomed.23`) - via option 2 "Send an envoy to Romulus."
- [Starfleet Security Meeting](https://www.stnewhorizons.org/ai/events/STH_tomed.24.md) (`STH_tomed.24`) - via option 2 "Attempt to talk."

## Triggers (2)

Events this event fires:

- [War has been declared](https://www.stnewhorizons.org/ai/events/STH_tomed.27.md) (`STH_tomed.27`) - from option 2
- [The Treaty of Algeron](https://www.stnewhorizons.org/ai/events/STH_tomed.28.md) (`STH_tomed.28`) - from option 1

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
- depth 9: [Starfleet Security Meeting](https://www.stnewhorizons.org/ai/events/STH_tomed.23.md) (`STH_tomed.23`)
- depth 10: [Incoming Message from Starfleet](https://www.stnewhorizons.org/ai/events/STH_tomed.25.md) (`STH_tomed.25`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
