# The Protostar is safe

- **Type:** Event
- **ID:** `STH_prodigy.121`
- **Listed in:** [Events > STH_prodigy](https://www.stnewhorizons.org/ai/events/groups/sth-prodigy.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_prodigy&selectedEvent=STH_prodigy.121](https://www.stnewhorizons.org/events.html?namespace=STH_prodigy&selectedEvent=STH_prodigy.121)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_prodigy` (faction: generic, category: story, 89 events)
- **Title:** The Protostar is safe (text key `STH_prodigy.121.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_protostar` ([image](https://www.stnewhorizons.org/pictures/protostar.webp))
- **Source file:** `STH_prodigy_story_events.txt`

## Description

With the battle over Dal watches as the remaining \[Root.GetName\] ships begin their search for the Protostar in a bid to try and salvage the ship and rescue what remains of his young crew.

## Options (1)

1. The Protostar is safe.

## Option 1 of 1: The Protostar is safe.

Button text key: `STH_prodigy.121.a`

### Effects

- **If the following is true:**
  - Country flag *"terran_empire"* is set
- **Then do:**
  - Spawn Legend Te Protostar: **yes**
- **If the following is true:**
  - Country flag *"confederacy_of_earth"* is set
- **Then do:**
  - Spawn Legend Css Protostar: **yes**
- **If the following is true:**
  - Country flag *"united_federation_of_planets"* is set OR Country flag *"united_earth"* is set OR Country flag *"terra_prime"* is set
  - **None of these:**
    - Country flag *"confederacy_of_earth"* is set
    - Country flag *"terran_empire"* is set
- **Then do:**
  - Spawn Legend Protostar: **yes**
- **If the following is true:**
  - Country flag *"prodigy_situation_leader_rescued"* is set
- **Then do:**
  - **Pick a random owned fleet:**
    - **Where:**
      - Fleet flag *"legend_protostar"* is set
    - Assign leader: Target "prodigy hero leader"

## Triggered By (1)

Events that fire this event:

- [`STH_prodigy.120`](https://www.stnewhorizons.org/ai/events/STH_prodigy.120.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 58 events linked by triggering. Chain start: [Special Project Completed](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.502.md) (`STH_minor_anomaly.502`); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Special Project Completed](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.502.md) (`STH_minor_anomaly.502`)
- depth 1: [First Contact](https://www.stnewhorizons.org/ai/events/action.1.md) (`action.1`)
- depth 2: [Harsh Words from Solum](https://www.stnewhorizons.org/ai/events/STH_prodigy.123.md) (`STH_prodigy.123`)
- depth 3: [`STH_prodigy.120`](https://www.stnewhorizons.org/ai/events/STH_prodigy.120.md)
- depth 4: [The Protostar is safe](https://www.stnewhorizons.org/ai/events/STH_prodigy.121.md) (`STH_prodigy.121`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
