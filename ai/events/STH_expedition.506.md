# The aliens power down weapons

- **Type:** Event
- **ID:** `STH_expedition.506`
- **Listed in:** [Events > STH_expedition](https://www.stnewhorizons.org/ai/events/groups/sth-expedition.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_expedition&selectedEvent=STH_expedition.506](https://www.stnewhorizons.org/events.html?namespace=STH_expedition&selectedEvent=STH_expedition.506)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_expedition` (faction: generic, category: misc, 31 events)
- **Title:** The aliens power down weapons (text key `STH_expedition.506.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_f_alienship1` ([image](https://www.stnewhorizons.org/pictures/f_alien_ship1.webp))
- **Source file:** `STH_expedition_events.txt`

## Description

After a lengthy exchange of communications between the ships we managed to explain to the aliens that we were not responsible for attacking their ship as our technology doesn't match the weapon damage on the derelict ship's hull or the collecting equipment found on board of it.

Thankful of our attempts to both try and help the derelict vessel and also for contacting them when the faith of the crew was discovered the aliens offer us a small reward and take their damaged vessel in tow back to their homeworld.

## Trigger Conditions

The event can only fire if:

- **Not:** Country flag *"sth_expedition_recalled"* is set

## Options (1)

1. Continue our voyage.

## Option 1 of 1: Continue our voyage.

Button text key: `STH_expedition.506.a`

### Effects

- **The owner:**
  - **Small Scaling Research Reward:**
    - Research Type: Engineering Research
- **The owner:**
  - **Small Scaling Research Reward:**
    - Research Type: Society Research
- **The owner:**
  - Medium Fixed Latinum Reward: **yes**
- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"sth_expedition_leader_1"* is set OR Leader flag *"sth_expedition_leader_2"* is set OR Leader flag *"sth_expedition_leader_3"* is set
  - +200 Add Experience

## Triggered By (1)

Events that fire this event:

- [An alien ship is hailing us](https://www.stnewhorizons.org/ai/events/STH_expedition.505.md) (`STH_expedition.505`) - via option 1 "Explain the situation to them."

## Event Chain

Part of a chain of 87 events linked by triggering. Chain start: [`STH_expedition_1.1`](https://www.stnewhorizons.org/ai/events/STH_expedition_1.1.md); this event is at depth 5.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_expedition_1.1`](https://www.stnewhorizons.org/ai/events/STH_expedition_1.1.md)
- depth 1: [Three Year Mission 1: A derelict ship discovered](https://www.stnewhorizons.org/ai/events/STH_expedition.500.md) (`STH_expedition.500`)
- depth 2: [The faith of the crew](https://www.stnewhorizons.org/ai/events/STH_expedition.503.md) (`STH_expedition.503`)
- depth 3: [`STH_expedition.504`](https://www.stnewhorizons.org/ai/events/STH_expedition.504.md)
- depth 4: [An alien ship is hailing us](https://www.stnewhorizons.org/ai/events/STH_expedition.505.md) (`STH_expedition.505`)
- depth 5: [The aliens power down weapons](https://www.stnewhorizons.org/ai/events/STH_expedition.506.md) (`STH_expedition.506`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
