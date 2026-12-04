# Intelligence Oversight Committee

- **Type:** Event
- **ID:** `STH_espionage_mechanic.25`
- **Listed in:** [Events > STH_espionage_mechanic](https://www.stnewhorizons.org/ai/events/groups/sth-espionage-mechanic.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_espionage_mechanic&selectedEvent=STH_espionage_mechanic.25](https://www.stnewhorizons.org/events.html?namespace=STH_espionage_mechanic&selectedEvent=STH_espionage_mechanic.25)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_espionage_mechanic` (faction: generic, category: misc, 61 events)
- **Title:** Intelligence Oversight Committee (text key `STH_espionage_mechanic.25.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_transporterAccident` ([image](https://www.stnewhorizons.org/pictures/transporterAccident.webp))
- **Source file:** `STH_espionage_mechanic.txt`

## Description

Our operatives have successfully eliminated \[From.GetName\] \[FromFrom.GetTitle\] \[FromFrom.GetName\] in what was framed as a fluke transporter accident.

No evidence of our involvement was detected.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - **The source's source:**
    - **Kill leader:**
      - Show Notification: **no**

## Options (1)

1. Excellent.

## Option 1 of 1: Excellent.

Button text key: `STH_espionage_mechanic.25.a`

### Effects

- Small Fixed Influence Reward: **yes**

## Triggered By (1)

Events that fire this event:

- [Leader Killed!](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.24.md) (`STH_espionage_mechanic.24`) - via option 1 "Unfortunate."

## Event Chain

Part of a chain of 41 events linked by triggering. Chain start: [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_operation.1902.md) (`STH_operation.1902`); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_operation.1902.md) (`STH_operation.1902`)
- depth 1: [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.10.md) (`STH_espionage_mechanic.10`)
- depth 2: [Leader Killed!](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.24.md) (`STH_espionage_mechanic.24`)
- depth 3: [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.25.md) (`STH_espionage_mechanic.25`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
