# Reponse from Starfleet Command

- **Type:** Event
- **ID:** `STH_tomed.9`
- **Listed in:** [Events > STH_tomed](https://www.stnewhorizons.org/ai/events/groups/sth-tomed.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_tomed&selectedEvent=STH_tomed.9](https://www.stnewhorizons.org/events.html?namespace=STH_tomed&selectedEvent=STH_tomed.9)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_tomed` (faction: romulan, category: misc, 45 events)
- **Title:** Reponse from Starfleet Command (text key `STH_tomed.9.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_romulanTMPEra` ([image](https://www.stnewhorizons.org/pictures/romulanTMPEra.webp))
- **Source file:** `STH_tomed_incident_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

It appears the Federation has more courage than we gave them credit for, and have refused to cower like the varuul that they are.

Our monitoring stations are picking up increased activity along our borders and a build-up of Starfleet warships.

## Description variant 2 of 2

As expected the Federation has no backbone and they have crumpled beneath the threats we have made.

Once again the Romulan Star Empire has demonstrated its rightful place at the top of pack.

## Options (2)

1. Those cowards.
2. We cannot allow this insult.

## Option 1 of 2: Those cowards.

Button text key: `STH_tomed.9.a`

### Shows if

The option is only shown if:

- Country flag *"romulan_tomed_incident_ufp_backdown"* is set

### Effects

- Gain Unity +350, Influence +250

## Option 2 of 2: We cannot allow this insult.

Button text key: `STH_tomed.9.b`

### Shows if

The option is only shown if:

- Country flag *"romulan_tomed_incident_ufp_escalate"* is set

### Effects

- Trigger event [STH_tomed.11](https://www.stnewhorizons.org/ai/events/STH_tomed.11.md) after 35 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 5`
- **More likely (x1000)** if Global flag *"STH_canon_mode_on"* is set

### Triggers events

- [Federation provocation](https://www.stnewhorizons.org/ai/events/STH_tomed.11.md) (`STH_tomed.11`)

## Triggered By (1)

Events that fire this event:

- [Transmission From Romulus](https://www.stnewhorizons.org/ai/events/STH_tomed.8.md) (`STH_tomed.8`) - via option 3 "We do not back down from bullies.", option 4 "Back down."

## Triggers (1)

Events this event fires:

- [Federation provocation](https://www.stnewhorizons.org/ai/events/STH_tomed.11.md) (`STH_tomed.11`) - from option 2

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 7.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md)
- depth 4: [Tal Shiar Report](https://www.stnewhorizons.org/ai/events/STH_tomed.2.md) (`STH_tomed.2`)
- depth 5: [Starfleet Security Report](https://www.stnewhorizons.org/ai/events/STH_tomed.3.md) (`STH_tomed.3`)
- depth 6: [Federation provocation](https://www.stnewhorizons.org/ai/events/STH_tomed.11.md) (`STH_tomed.11`)
- depth 7: [Reponse from Starfleet Command](https://www.stnewhorizons.org/ai/events/STH_tomed.9.md) (`STH_tomed.9`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
