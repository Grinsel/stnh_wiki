# Leader Killed!

- **Type:** Event
- **ID:** `STH_espionage_mechanic.24`
- **Listed in:** [Events > STH_espionage_mechanic](https://www.stnewhorizons.org/ai/events/groups/sth-espionage-mechanic.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_espionage_mechanic&selectedEvent=STH_espionage_mechanic.24](https://www.stnewhorizons.org/events.html?namespace=STH_espionage_mechanic&selectedEvent=STH_espionage_mechanic.24)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_espionage_mechanic` (faction: generic, category: misc, 61 events)
- **Title:** Leader Killed! (text key `STH_espionage_mechanic.24.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_transporterAccident` ([image](https://www.stnewhorizons.org/pictures/transporterAccident.webp))
- **Source file:** `STH_espionage_mechanic.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

\[assassinated_leader.GetName\] has been killed in a transporter accident. The accident appears to have been caused by a power surge in the receiving transporter pad's materialisation mechanism and a failure of the secondary due to poor maintenance.

Billions across \[Root.GetName\] space have united mourning \[assassinated_leader.GetName\].

**Condition** (this text is used if):

- Country flag *"espionageDetected"* is set

## Description variant 2 of 2

\[assassinated_leader.GetName\] has been killed in a transporter accident. The accident appears to have been caused by a power surge in the receiving transporter pad's materialisation mechanism and a failure of the secondary due to poor maintenance.

Billions across \[Root.GetName\] space have united mourning \[assassinated_leader.GetName\].

Unlocked: Counter-Espionage Policy.

**Condition** (this text is used if):

- **Not:** Country flag *"espionageDetected"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remember this as target *"assassinated_leader_targetted_country"*
- Assassinate Random Leader: **yes**

## Options (1)

1. Unfortunate.

## Option 1 of 1: Unfortunate.

Button text key: `STH_espionage_mechanic.24.a`

### Effects

- ***Behind the scenes:***
  - **The source:**
    - Trigger event [STH_espionage_mechanic.25](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.25.md)
  - Sth Register Espionage Detection: **yes**

### Triggers events

- [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.25.md) (`STH_espionage_mechanic.25`)

## Triggered By (1)

Events that fire this event:

- [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.10.md) (`STH_espionage_mechanic.10`) - via option 1 "Low-intensity operations.", option 2 "Medium-intensity operations.", option 3 "High-intensity operations."

## Triggers (1)

Events this event fires:

- [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.25.md) (`STH_espionage_mechanic.25`) - from option 1

## Event Chain

Part of a chain of 41 events linked by triggering. Chain start: [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_operation.1902.md) (`STH_operation.1902`); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_operation.1902.md) (`STH_operation.1902`)
- depth 1: [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.10.md) (`STH_espionage_mechanic.10`)
- depth 2: [Leader Killed!](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.24.md) (`STH_espionage_mechanic.24`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
