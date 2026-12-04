# Intelligence Oversight Committee

- **Type:** Event
- **ID:** `STH_espionage_mechanic.21`
- **Listed in:** [Events > STH_espionage_mechanic](https://www.stnewhorizons.org/ai/events/groups/sth-espionage-mechanic.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_espionage_mechanic&selectedEvent=STH_espionage_mechanic.21](https://www.stnewhorizons.org/events.html?namespace=STH_espionage_mechanic&selectedEvent=STH_espionage_mechanic.21)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_espionage_mechanic` (faction: generic, category: misc, 61 events)
- **Title:** Intelligence Oversight Committee (text key `STH_espionage_mechanic.21.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_starshipExplosion` ([image](https://www.stnewhorizons.org/pictures/starshipExplosion.webp))
- **Source file:** `STH_espionage_mechanic.txt`

## Description

A deep cover operative in the \[From.GetName\] assigned to the \[FromFrom.GetName\] has successfully triggered a catastrophic drive failure, destroying the vessel.

The operative - brainwashed to appear as a barely competent, borderline neurotic - served as a junior technician aboard the \[FromFrom.GetName\]. Upon activation of his submerged personality, the operative altered an engineering maintenance roster and assigned himself to the essential maintenance task.

The asset was lost alongside all members of the \[FromFrom.GetName\]'s crew.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - **The source's source:**
    - Destroy Ship: This

## Options (1)

1. Excellent.

## Option 1 of 1: Excellent.

Button text key: `STH_espionage_mechanic.21.a`

### Effects

- Small Fixed Influence Reward: **yes**

## Triggered By (1)

Events that fire this event:

- [Military Assets Sabotaged](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.20.md) (`STH_espionage_mechanic.20`) - via option 1 "Unfortunate."

## Event Chain

Part of a chain of 41 events linked by triggering. Chain start: [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_operation.1902.md) (`STH_operation.1902`); this event is at depth 7.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_operation.1902.md) (`STH_operation.1902`)
- depth 1: [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.10.md) (`STH_espionage_mechanic.10`)
- depth 2: [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.9.md) (`STH_espionage_mechanic.9`)
- depth 3: [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.2.md) (`STH_espionage_mechanic.2`)
- depth 4: [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.7.md) (`STH_espionage_mechanic.7`)
- depth 5: [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.8.md) (`STH_espionage_mechanic.8`)
- depth 6: [Military Assets Sabotaged](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.20.md) (`STH_espionage_mechanic.20`)
- depth 7: [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.21.md) (`STH_espionage_mechanic.21`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
