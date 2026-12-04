# Active Borg Drones Detected

- **Type:** Event
- **ID:** `sth_borg_situation.200`
- **Listed in:** [Events > sth_borg_situation](https://www.stnewhorizons.org/ai/events/groups/sth-borg-situation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_borg_situation&selectedEvent=sth_borg_situation.200](https://www.stnewhorizons.org/events.html?namespace=sth_borg_situation&selectedEvent=sth_borg_situation.200)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `sth_borg_situation` (faction: borg, category: misc, 15 events)
- **Title:** Active Borg Drones Detected (text key `sth_borg_situation.200.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_borgDeassimilation1` ([image](https://www.stnewhorizons.org/pictures/borgDeassimilation1.webp))
- **Source file:** `STH_borg_situation_events.txt`

## Description

Our security forces have detected active Borg Drones within our borders. These assimilated individuals still feel and heed the call of the Borg Collective and should be considered dangerous.

Our scientists recommend setting up a task force to begin the process of either eradicating or de-assimilating these drones to resolve the situation.

## Trigger Conditions

The event can only fire if:

- Is not an Assimilator
- Has policy: *"drone_deactivation"* OR Has policy: *"drone_de_assimilation_1"* OR Has policy: *"drone_de_assimilation_2"*
- **Any Controlled Planet:**
  - Is a colony
  - **Any Owned Pop Group:**
    - Is Assimilated Species: **yes**
- **None of the following:**
  - **Any Situation:**
    - Is Situation Type: Borg De-assimilation Operation

## Options (2)

1. We must act now.
2. Take no action.

## Option 1 of 2: We must act now.

Button text key: `sth_borg_situation.200.a`

### Effects

- **Start Situation:**
  - Type: Borg De-assimilation Operation
  - **Target:** root
- *Log: "\[This.GetName\] - situation_borg_deassimilation started"*

## Option 2 of 2: Take no action.

Button text key: `sth_borg_situation.200.b`

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 0`

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_yearly_pulse_country`

## Triggered By (1)

Events that fire this event:

- [Assimilated Pops](https://www.stnewhorizons.org/ai/events/STH_policy.90.md) (`STH_policy.90`) - via option 1 "Recall Expedition 1."

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 10.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md)
- depth 4: [USS Titan NCC-1777 Commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.528.md) (`STH_shipyards.528`)
- depth 5: [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.30.md) (`STH_shipyards.30`)
- depth 6: [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.29.md) (`STH_shipyards.29`)
- depth 7: [Advanced Starship Design Bureau](https://www.stnewhorizons.org/ai/events/STH_shipyards.10.md) (`STH_shipyards.10`)
- depth 8: [Advance Diplomacy Menu](https://www.stnewhorizons.org/ai/events/STH_policy.999.md) (`STH_policy.999`)
- depth 9: [Assimilated Pops](https://www.stnewhorizons.org/ai/events/STH_policy.90.md) (`STH_policy.90`)
- depth 10: [Active Borg Drones Detected](https://www.stnewhorizons.org/ai/events/sth_borg_situation.200.md) (`sth_borg_situation.200`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
