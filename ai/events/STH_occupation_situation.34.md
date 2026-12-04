# Explosions Heard

- **Type:** Event
- **ID:** `STH_occupation_situation.34`
- **Listed in:** [Events > STH_occupation_situation](https://www.stnewhorizons.org/ai/events/groups/sth-occupation-situation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_occupation_situation&selectedEvent=STH_occupation_situation.34](https://www.stnewhorizons.org/events.html?namespace=STH_occupation_situation&selectedEvent=STH_occupation_situation.34)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_occupation_situation` (faction: dominion, category: misc, 95 events)
- **Title:** Explosions Heard (text key `STH_occupation_situation.34.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_burning_settlement` ([image](https://www.stnewhorizons.org/pictures/burning_settlement.webp))
- **Source file:** `STH_bajoran_occupation_situation_events.txt`

## Description

News coming in from Rakantha Province that there have been explosions at one of the Cardassian Military bases, the Cardassians are claiming that the matter was purely an internal incident and that there was no breach in security, however this has not stopped rumours circulating that a band of Bajoran youths manages to sneak into the base and ignite an ammunitions cache.

## Options (1)

1. Interesting.

## Option 1 of 1: Interesting.

Button text key: `STH_occupation_situation.34.a`

### Effects

- **The capital planet:**
  - Apply modifier **"Terror Victims"** for 360 days

## Triggered By (1)

Events that fire this event:

- [`STH_occupation_situation.23`](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.23.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 16 events linked by triggering. Chain start: [`STH_occupation_situation.23`](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.23.md); this event is at depth 1.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_occupation_situation.23`](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.23.md)
- depth 1: [Explosions Heard](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.34.md) (`STH_occupation_situation.34`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
