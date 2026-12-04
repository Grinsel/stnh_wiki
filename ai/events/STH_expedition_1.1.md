# STH_expedition_1.1

- **Type:** Event
- **ID:** `STH_expedition_1.1`
- **Listed in:** [Events > STH_expedition_1](https://www.stnewhorizons.org/ai/events/groups/sth-expedition-1.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_expedition_1&selectedEvent=STH_expedition_1.1](https://www.stnewhorizons.org/events.html?namespace=STH_expedition_1&selectedEvent=STH_expedition_1.1)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_expedition_1` (faction: generic, category: misc, 27 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_expedition_events_1.txt`

## Trigger Conditions

The event can only fire if:

- **Not:** Country flag *"sth_expedition_recalled"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Randomly choose one of:**
  - **30:**
    - *Log: "STH_expedition - planet survey Y1"*
    - Trigger event [STH_expedition_1.8](https://www.stnewhorizons.org/ai/events/STH_expedition_1.8.md)
  - **10:**
    - *Log: "STH_expedition - attack Y1"*
    - Trigger event [STH_expedition_1.21](https://www.stnewhorizons.org/ai/events/STH_expedition_1.21.md)
  - **20:**
    - *Log: "STH_expedition - ancient civ Y1"*
    - Trigger event [STH_expedition_1.11](https://www.stnewhorizons.org/ai/events/STH_expedition_1.11.md)
  - **30:**
    - *Log: "STH_expedition - SOS Y1"*
    - Trigger event [STH_expedition_1.25](https://www.stnewhorizons.org/ai/events/STH_expedition_1.25.md)
  - **10:**
    - **Modifier:**
      - `factor = 0`
      - Country flag *"fight_or_flight_event"* is set
    - *Log: "STH_expedition - fight or flight 1"*
    - Trigger event [STH_expedition.500](https://www.stnewhorizons.org/ai/events/STH_expedition.500.md)

## Triggers (5)

Events this event fires:

- [Three Year Mission 1: A derelict ship discovered](https://www.stnewhorizons.org/ai/events/STH_expedition.500.md) (`STH_expedition.500`) - from the event's own effects (not a specific option)
- [Three Year Mission 1: Planet Survey](https://www.stnewhorizons.org/ai/events/STH_expedition_1.8.md) (`STH_expedition_1.8`) - from the event's own effects (not a specific option)
- [Three Year Mission 1: Ancient Civilisation](https://www.stnewhorizons.org/ai/events/STH_expedition_1.11.md) (`STH_expedition_1.11`) - from the event's own effects (not a specific option)
- [Three Year Mission 1: Under Attack](https://www.stnewhorizons.org/ai/events/STH_expedition_1.21.md) (`STH_expedition_1.21`) - from the event's own effects (not a specific option)
- [Three Year Mission 1: Distress Call](https://www.stnewhorizons.org/ai/events/STH_expedition_1.25.md) (`STH_expedition_1.25`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 87 events linked by triggering. Chain start: [`STH_expedition_1.1`](https://www.stnewhorizons.org/ai/events/STH_expedition_1.1.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_expedition_1.1`](https://www.stnewhorizons.org/ai/events/STH_expedition_1.1.md) <- **this event**
- depth 1: [Three Year Mission 1: A derelict ship discovered](https://www.stnewhorizons.org/ai/events/STH_expedition.500.md) (`STH_expedition.500`)
- depth 1: [Three Year Mission 1: Ancient Civilisation](https://www.stnewhorizons.org/ai/events/STH_expedition_1.11.md) (`STH_expedition_1.11`)
- depth 1: [Three Year Mission 1: Under Attack](https://www.stnewhorizons.org/ai/events/STH_expedition_1.21.md) (`STH_expedition_1.21`)
- depth 1: [Three Year Mission 1: Distress Call](https://www.stnewhorizons.org/ai/events/STH_expedition_1.25.md) (`STH_expedition_1.25`)
- depth 1: [Three Year Mission 1: Planet Survey](https://www.stnewhorizons.org/ai/events/STH_expedition_1.8.md) (`STH_expedition_1.8`)
- depth 2: [The faith of the crew](https://www.stnewhorizons.org/ai/events/STH_expedition.503.md) (`STH_expedition.503`)
- depth 2: [Three Year Mission 1: Ancient Civilisation - Research found](https://www.stnewhorizons.org/ai/events/STH_expedition_1.12.md) (`STH_expedition_1.12`)
- depth 2: [Three Year Mission 1: Ancient Civilisation - Weapons!](https://www.stnewhorizons.org/ai/events/STH_expedition_1.13.md) (`STH_expedition_1.13`)
- depth 2: [Three Year Mission 1: Ancient Civilisation - Nothing](https://www.stnewhorizons.org/ai/events/STH_expedition_1.14.md) (`STH_expedition_1.14`)
- depth 2: [Ship Destroyed, escape pods found!](https://www.stnewhorizons.org/ai/events/STH_expedition_1.1002.md) (`STH_expedition_1.1002`)
- depth 2: [Three Year Mission 1: Victory](https://www.stnewhorizons.org/ai/events/STH_expedition_1.22.md) (`STH_expedition_1.22`)
- depth 2: [Three Year Mission 1: Defeat](https://www.stnewhorizons.org/ai/events/STH_expedition_1.23.md) (`STH_expedition_1.23`)
- depth 2: [Three Year Mission 1: Distress Call](https://www.stnewhorizons.org/ai/events/STH_expedition_1.26.md) (`STH_expedition_1.26`)
- depth 2: [Three Year Mission 1: Distress Call](https://www.stnewhorizons.org/ai/events/STH_expedition_1.27.md) (`STH_expedition_1.27`)
- depth 2: [Three Year Mission 1: Planet Survey](https://www.stnewhorizons.org/ai/events/STH_expedition_1.10.md) (`STH_expedition_1.10`)
- depth 2: [Three Year Mission 1: Planet Survey](https://www.stnewhorizons.org/ai/events/STH_expedition_1.9.md) (`STH_expedition_1.9`)
- depth 3: [`STH_expedition.504`](https://www.stnewhorizons.org/ai/events/STH_expedition.504.md)
- depth 4: [An alien ship is hailing us](https://www.stnewhorizons.org/ai/events/STH_expedition.505.md) (`STH_expedition.505`)
- depth 4: [An alien ship is closing fast](https://www.stnewhorizons.org/ai/events/STH_expedition.507.md) (`STH_expedition.507`)
- depth 4: [An alien ship is closing fast](https://www.stnewhorizons.org/ai/events/STH_expedition.510.md) (`STH_expedition.510`)
- depth 5: [The aliens power down weapons](https://www.stnewhorizons.org/ai/events/STH_expedition.506.md) (`STH_expedition.506`)
- depth 5: [The new ship opens fire on our attackers](https://www.stnewhorizons.org/ai/events/STH_expedition.508.md) (`STH_expedition.508`)
- depth 5: [The new ship withdraws from battle](https://www.stnewhorizons.org/ai/events/STH_expedition.509.md) (`STH_expedition.509`)
- depth 5: [Our ship is taking heavy damage](https://www.stnewhorizons.org/ai/events/STH_expedition.511.md) (`STH_expedition.511`)
- depth 5: [Minimal damage done to the alien ship](https://www.stnewhorizons.org/ai/events/STH_expedition.512.md) (`STH_expedition.512`)
- depth 6: [Big explosion on the hostile alien vessel](https://www.stnewhorizons.org/ai/events/STH_expedition.513.md) (`STH_expedition.513`)
- depth 2: [`STH_expedition_1.6`](https://www.stnewhorizons.org/ai/events/STH_expedition_1.6.md)
- depth 2: [`STH_expedition_1.7`](https://www.stnewhorizons.org/ai/events/STH_expedition_1.7.md)
- depth 3: [Three Year Mission 2: A derelict ship discovered](https://www.stnewhorizons.org/ai/events/STH_expedition.501.md) (`STH_expedition.501`)
- depth 3: [Three Year Mission 3: A derelict ship discovered](https://www.stnewhorizons.org/ai/events/STH_expedition.502.md) (`STH_expedition.502`)
- depth 3: [Three Year Mission 1: Primitive Culture Found](https://www.stnewhorizons.org/ai/events/STH_expedition_1.15.md) (`STH_expedition_1.15`)
- depth 3: [Three Year Mission 1: A Mission from Home](https://www.stnewhorizons.org/ai/events/STH_expedition_1.24.md) (`STH_expedition_1.24`)
- depth 3: [Three Year Mission 1: Trader Found](https://www.stnewhorizons.org/ai/events/STH_expedition_1.28.md) (`STH_expedition_1.28`)
- depth 4: [`STH_expedition_2.30`](https://www.stnewhorizons.org/ai/events/STH_expedition_2.30.md)
- depth 4: [`STH_expedition_2.31`](https://www.stnewhorizons.org/ai/events/STH_expedition_2.31.md)
- depth 4: [`STH_expedition_2.32`](https://www.stnewhorizons.org/ai/events/STH_expedition_2.32.md)
- depth 4: [`STH_expedition_3.60`](https://www.stnewhorizons.org/ai/events/STH_expedition_3.60.md)
- depth 4: [`STH_expedition_3.61`](https://www.stnewhorizons.org/ai/events/STH_expedition_3.61.md)
- depth 4: [`STH_expedition_3.62`](https://www.stnewhorizons.org/ai/events/STH_expedition_3.62.md)
- depth 4: [Three Year Mission 1: Primitive Culture Found](https://www.stnewhorizons.org/ai/events/STH_expedition_1.16.md) (`STH_expedition_1.16`)
- depth 4: [Three Year Mission 1: Primitive Culture - Disaster!](https://www.stnewhorizons.org/ai/events/STH_expedition_1.17.md) (`STH_expedition_1.17`)
- depth 5: [Three Year Mission 2: Planet Survey](https://www.stnewhorizons.org/ai/events/STH_expedition_2.33.md) (`STH_expedition_2.33`)
- depth 5: [Three Year Mission 2: Ancient Fleet](https://www.stnewhorizons.org/ai/events/STH_expedition_2.36.md) (`STH_expedition_2.36`)
- depth 5: [Three Year Mission 2: Ship Under Attack](https://www.stnewhorizons.org/ai/events/STH_expedition_2.46.md) (`STH_expedition_2.46`)
- depth 5: [Three Year Mission 2: Rescue mission](https://www.stnewhorizons.org/ai/events/STH_expedition_2.50.md) (`STH_expedition_2.50`)
- depth 5: [Three Year Mission 2: Primitive Culture Found](https://www.stnewhorizons.org/ai/events/STH_expedition_2.40.md) (`STH_expedition_2.40`)
- depth 5: [Three Year Mission 2: Mission from Lead Scientists](https://www.stnewhorizons.org/ai/events/STH_expedition_2.49.md) (`STH_expedition_2.49`)
- depth 5: [Three Year Mission 3: Planet Survey](https://www.stnewhorizons.org/ai/events/STH_expedition_3.63.md) (`STH_expedition_3.63`)
- depth 5: [Three Year Mission 3: Mysterious Starbase](https://www.stnewhorizons.org/ai/events/STH_expedition_3.67.md) (`STH_expedition_3.67`)
- depth 5: [Three Year Mission 3: Ship Under Attack](https://www.stnewhorizons.org/ai/events/STH_expedition_3.77.md) (`STH_expedition_3.77`)
- depth 5: [Three Year Mission 3: Distress Call](https://www.stnewhorizons.org/ai/events/STH_expedition_3.81.md) (`STH_expedition_3.81`)
- depth 5: [Three Year Mission 3: Primitive Culture Found](https://www.stnewhorizons.org/ai/events/STH_expedition_3.71.md) (`STH_expedition_3.71`)
- depth 5: [Three Year Mission 3: Mission from Our Lead Scientists](https://www.stnewhorizons.org/ai/events/STH_expedition_3.80.md) (`STH_expedition_3.80`)
- depth 5: [Three Year Mission 1: Primitive Culture Saved](https://www.stnewhorizons.org/ai/events/STH_expedition_1.18.md) (`STH_expedition_1.18`)
- depth 5: [Three Year Mission 1: Unable to save primitive culture](https://www.stnewhorizons.org/ai/events/STH_expedition_1.19.md) (`STH_expedition_1.19`)
- depth 5: [Three Year Mission 1: Crew lost](https://www.stnewhorizons.org/ai/events/STH_expedition_1.20.md) (`STH_expedition_1.20`)
- depth 6: [Three Year Mission 2: Planet Survey](https://www.stnewhorizons.org/ai/events/STH_expedition_2.34.md) (`STH_expedition_2.34`)
- depth 6: [Three Year Mission 2: Planet Survey](https://www.stnewhorizons.org/ai/events/STH_expedition_2.35.md) (`STH_expedition_2.35`)
- depth 6: [Three Year Mission 2: Ancient Fleet](https://www.stnewhorizons.org/ai/events/STH_expedition_2.37.md) (`STH_expedition_2.37`)
- depth 6: [Three Year Mission 2: Ancient Fleet](https://www.stnewhorizons.org/ai/events/STH_expedition_2.38.md) (`STH_expedition_2.38`)
- depth 6: [Three Year Mission 1: Ancient Civilisation - Nothing](https://www.stnewhorizons.org/ai/events/STH_expedition_2.39.md) (`STH_expedition_2.39`)
- depth 6: [Ship Destroyed, escape pods found!](https://www.stnewhorizons.org/ai/events/STH_expedition_2.1002.md) (`STH_expedition_2.1002`)
- depth 6: [Three Year Mission 2: Victory](https://www.stnewhorizons.org/ai/events/STH_expedition_2.47.md) (`STH_expedition_2.47`)
- depth 6: [Three Year Mission 2: Defeat](https://www.stnewhorizons.org/ai/events/STH_expedition_2.48.md) (`STH_expedition_2.48`)
- depth 6: [Three Year Mission 2: Freighter saved](https://www.stnewhorizons.org/ai/events/STH_expedition_2.51.md) (`STH_expedition_2.51`)
- depth 6: [Three Year Mission 2: Freighter destroyed](https://www.stnewhorizons.org/ai/events/STH_expedition_2.52.md) (`STH_expedition_2.52`)
- depth 6: [Three Year Mission 2: Primitive Culture](https://www.stnewhorizons.org/ai/events/STH_expedition_2.41.md) (`STH_expedition_2.41`)
- depth 6: [Three Year Mission 2: Primitive Culture - Disaster!](https://www.stnewhorizons.org/ai/events/STH_expedition_2.42.md) (`STH_expedition_2.42`)
- depth 6: [Three Year Mission 3: Strange New Worlds](https://www.stnewhorizons.org/ai/events/STH_expedition_3.65.md) (`STH_expedition_3.65`)
- depth 6: [Three Year Mission 3: Strange New Worlds](https://www.stnewhorizons.org/ai/events/STH_expedition_3.66.md) (`STH_expedition_3.66`)
- depth 6: [Three Year Mission 3: Mysterious Starbase](https://www.stnewhorizons.org/ai/events/STH_expedition_3.68.md) (`STH_expedition_3.68`)
- depth 6: [Three Year Mission 3: Ancient Starbase](https://www.stnewhorizons.org/ai/events/STH_expedition_3.69.md) (`STH_expedition_3.69`)
- depth 6: [Three Year Mission 3: No data found](https://www.stnewhorizons.org/ai/events/STH_expedition_3.70.md) (`STH_expedition_3.70`)
- depth 6: [Ship Destroyed, escape pods found!](https://www.stnewhorizons.org/ai/events/STH_expedition_3.1002.md) (`STH_expedition_3.1002`)
- depth 6: [Three Year Mission 3: Victory](https://www.stnewhorizons.org/ai/events/STH_expedition_3.78.md) (`STH_expedition_3.78`)
- depth 6: [Three Year Mission 3: Defeat](https://www.stnewhorizons.org/ai/events/STH_expedition_3.79.md) (`STH_expedition_3.79`)
- depth 6: [Three Year Mission 3: Freighter saved](https://www.stnewhorizons.org/ai/events/STH_expedition_3.82.md) (`STH_expedition_3.82`)
- depth 6: [Three Year Mission 3: Distress Call](https://www.stnewhorizons.org/ai/events/STH_expedition_3.83.md) (`STH_expedition_3.83`)
- depth 6: [Three Year Mission 3: Primitive Culture Found](https://www.stnewhorizons.org/ai/events/STH_expedition_3.72.md) (`STH_expedition_3.72`)
- depth 6: [Three Year Mission 3: Primitive Culture - Disaster!](https://www.stnewhorizons.org/ai/events/STH_expedition_3.73.md) (`STH_expedition_3.73`)
- depth 7: [Three Year Mission 2: Primitive Culture Saved](https://www.stnewhorizons.org/ai/events/STH_expedition_2.43.md) (`STH_expedition_2.43`)
- depth 7: [Three Year Mission 2: Unable to Save Primitives](https://www.stnewhorizons.org/ai/events/STH_expedition_2.44.md) (`STH_expedition_2.44`)
- depth 7: [Three Year Mission 2: Crew lost](https://www.stnewhorizons.org/ai/events/STH_expedition_2.45.md) (`STH_expedition_2.45`)
- depth 7: [Three Year Mission 3: Primitive Culture Saved](https://www.stnewhorizons.org/ai/events/STH_expedition_3.74.md) (`STH_expedition_3.74`)
- depth 7: [Three Year Mission 3: Unable to save primitive culture](https://www.stnewhorizons.org/ai/events/STH_expedition_3.75.md) (`STH_expedition_3.75`)
- depth 7: [Three Year Mission 3: Crew lost](https://www.stnewhorizons.org/ai/events/STH_expedition_3.76.md) (`STH_expedition_3.76`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
