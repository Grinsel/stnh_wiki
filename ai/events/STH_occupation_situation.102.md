# The Bajoran Occupation

- **Type:** Event
- **ID:** `STH_occupation_situation.102`
- **Listed in:** [Events > STH_occupation_situation](https://www.stnewhorizons.org/ai/events/groups/sth-occupation-situation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_occupation_situation&selectedEvent=STH_occupation_situation.102](https://www.stnewhorizons.org/events.html?namespace=STH_occupation_situation&selectedEvent=STH_occupation_situation.102)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_occupation_situation` (faction: dominion, category: misc, 95 events)
- **Title:** The Bajoran Occupation (text key `STH_occupation_situation.102.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_terok_nor` ([image](https://www.stnewhorizons.org/pictures/terok_nor.webp))
- **Source file:** `STH_bajoran_occupation_situation_events.txt`

## Description

The people of the planet Bajor have long been oppressed under a brutal occupation of their homeworld, it appears they no longer wish to live under these conditions and a number of resistance cells have started to rise up against their overlords. Our intelligence reports indicated there has been a wave of bombings and attacks against foreign targets on the planet.

The Bajoran resistance has formally demanded the withdrawal of all foreign forces from the planet within 48 hours.

## Trigger Conditions

The event can only fire if:

- **None of these:**
  - Country flag *"bajoran_republic"* is set
  - Country flag *"cardassian_union"* is set

## Options (1)

1. An interesting development.

## Option 1 of 1: An interesting development.

Button text key: `STH_occupation_situation.102.a`

## Triggered By (1)

Events that fire this event:

- [The Occupation must end](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.105.md) (`STH_occupation_situation.105`) - via option 1 "Demand the withdrawal of \[bajoran_overlords.GetName\]."

## Event Chain

Part of a chain of 29 events linked by triggering. Chain start: [Peace conference sabotaged](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.115.md) (`STH_occupation_situation.115`); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Peace conference sabotaged](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.115.md) (`STH_occupation_situation.115`)
- depth 1: [Bajoran Freedom](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.106.md) (`STH_occupation_situation.106`)
- depth 2: [The Occupation must end](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.105.md) (`STH_occupation_situation.105`)
- depth 3: [The Bajoran Occupation](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.102.md) (`STH_occupation_situation.102`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
