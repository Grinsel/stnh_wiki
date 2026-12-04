# Borg Transwarp Node Discovered

- **Type:** Event
- **ID:** `STH_borg.5001`
- **Listed in:** [Events > STH_borg](https://www.stnewhorizons.org/ai/events/groups/sth-borg.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg&selectedEvent=STH_borg.5001](https://www.stnewhorizons.org/events.html?namespace=STH_borg&selectedEvent=STH_borg.5001)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_borg` (faction: borg, category: misc, 98 events)
- **Title:** Borg Transwarp Node Discovered (text key `STH_borg.5001.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_borgTMPEra` ([image](https://www.stnewhorizons.org/pictures/borgTMPEra.webp))
- **Source file:** `STH_borg_mechanics_events.txt`

## Description

In the wreckage of a Borg vessel our engineers have uncovered an intact Transwarp node complete with computer algorithm that allows the safe navigation of these treacherous tunnels through space.

Our scientists believe they can reverse engineer the tech and allow us to use Borg Transwarp Conduits to travel through space.

## Options (1)

1. What a find!

## Option 1 of 1: What a find!

Button text key: `STH_borg.5001.a`

### Effects

- Add Research Option: Transwarp Gateway Travel
- Set country flag *"tech_physics_transwarp_travel"*
- **Add Tech Progress:**
  - Tech: Transwarp Gateway Travel
  - +0.25 Progress

### Flags set

`tech_physics_transwarp_travel`

## Triggered By (2)

Events that fire this event:

- [`STH_borg.5000`](https://www.stnewhorizons.org/ai/events/STH_borg.5000.md) - via its own effects (not a specific option)
- [Borg Technology Investigated](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2160.md) (`STH_relics_flavour.2160`) - via option 1 "Excellent."

## Event Chain

Part of a chain of 65 events linked by triggering. Chain start: [Time to put the Bajoran's to Work](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.3.md) (`STH_occupation_situation.3`); this event is at depth 5.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Time to put the Bajoran's to Work](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.3.md) (`STH_occupation_situation.3`)
- depth 1: [A Prefect for Bajor](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.11.md) (`STH_occupation_situation.11`)
- depth 2: [Bajor belongs to us](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.7.md) (`STH_occupation_situation.7`)
- depth 3: [`STH_war.9971`](https://www.stnewhorizons.org/ai/events/STH_war.9971.md)
- depth 4: [`STH_borg.5000`](https://www.stnewhorizons.org/ai/events/STH_borg.5000.md)
- depth 5: [Borg Transwarp Node Discovered](https://www.stnewhorizons.org/ai/events/STH_borg.5001.md) (`STH_borg.5001`) <- **this event**

## Flags set by this event

`tech_physics_transwarp_travel`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
