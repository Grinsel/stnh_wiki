# STH_prodigy.120

- **Type:** Event
- **ID:** `STH_prodigy.120`
- **Listed in:** [Events > STH_prodigy](https://www.stnewhorizons.org/ai/events/groups/sth-prodigy.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_prodigy&selectedEvent=STH_prodigy.120](https://www.stnewhorizons.org/events.html?namespace=STH_prodigy&selectedEvent=STH_prodigy.120)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_prodigy` (faction: generic, category: story, 89 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_prodigy_story_events.txt`

## Trigger Conditions

The event can only fire if:

- **From:**
  - Country flag *"the_diviners_country"* is set
- **FromFromFrom:**
  - Fleet flag *"the_diviners_country_fleet"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"united_federation_of_planets"* is set OR Country flag *"united_earth"* is set OR Country flag *"terran_empire"* is set OR Country flag *"confederacy_of_earth"* is set
  - **If the following is true:**
    - Country flag *"prodigy_situation_protostar_saved"* is set
  - **Then do:**
    - Trigger event [STH_prodigy.121](https://www.stnewhorizons.org/ai/events/STH_prodigy.121.md)
  - **If the following is true:**
    - Country flag *"prodigy_situation_protostar_destroyed"* is set
  - **Then do:**
    - Trigger event [STH_prodigy.122](https://www.stnewhorizons.org/ai/events/STH_prodigy.122.md)
  - **If the following is true:**
    - Country flag *"prodigy_situation_reinforcements"* is set
  - **Then do:**
    - Trigger event [STH_prodigy.123](https://www.stnewhorizons.org/ai/events/STH_prodigy.123.md) after 4 days
  - **If the following is true:**
    - Country flag *"prodigy_situation_no_reinforcements"* is set
  - **Then do:**
    - Trigger event [STH_prodigy.125](https://www.stnewhorizons.org/ai/events/STH_prodigy.125.md) after 4 days
  - **If the following is true:**
    - Country flag *"prodigy_situation_dal_wins"* is set
  - **Then do:**
    - Trigger event [STH_prodigy.127](https://www.stnewhorizons.org/ai/events/STH_prodigy.127.md) after 60 days
  - **Pick a random country:**
    - **Where:**
      - Country flag *"the_diviners_country"* is set
    - Destroy country: yes
  - **Random Situation:**
    - **Where:**
      - Is Situation Type: The Return of Prodigy
    - Abort Situation: This

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_fleet_destroyed_perp`

## Triggers (5)

Events this event fires:

- [The Protostar is safe](https://www.stnewhorizons.org/ai/events/STH_prodigy.121.md) (`STH_prodigy.121`) - from the event's own effects (not a specific option)
- [The Protostar has been destroyed](https://www.stnewhorizons.org/ai/events/STH_prodigy.122.md) (`STH_prodigy.122`) - from the event's own effects (not a specific option)
- [Harsh Words from Solum](https://www.stnewhorizons.org/ai/events/STH_prodigy.123.md) (`STH_prodigy.123`) - from the event's own effects (not a specific option)
- [A message of Peace from Solum](https://www.stnewhorizons.org/ai/events/STH_prodigy.125.md) (`STH_prodigy.125`) - from the event's own effects (not a specific option)
- [Prodigy](https://www.stnewhorizons.org/ai/events/STH_prodigy.127.md) (`STH_prodigy.127`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 58 events linked by triggering. Chain start: [Special Project Completed](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.502.md) (`STH_minor_anomaly.502`); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Special Project Completed](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.502.md) (`STH_minor_anomaly.502`)
- depth 1: [First Contact](https://www.stnewhorizons.org/ai/events/action.1.md) (`action.1`)
- depth 2: [Harsh Words from Solum](https://www.stnewhorizons.org/ai/events/STH_prodigy.123.md) (`STH_prodigy.123`)
- depth 3: [`STH_prodigy.120`](https://www.stnewhorizons.org/ai/events/STH_prodigy.120.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
