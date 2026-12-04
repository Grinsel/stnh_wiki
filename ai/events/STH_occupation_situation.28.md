# Bajoran Dissent

- **Type:** Event
- **ID:** `STH_occupation_situation.28`
- **Listed in:** [Events > STH_occupation_situation](https://www.stnewhorizons.org/ai/events/groups/sth-occupation-situation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_occupation_situation&selectedEvent=STH_occupation_situation.28](https://www.stnewhorizons.org/events.html?namespace=STH_occupation_situation&selectedEvent=STH_occupation_situation.28)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_occupation_situation` (faction: dominion, category: misc, 95 events)
- **Title:** Bajoran Dissent (text key `STH_occupation_situation.28.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_bajor_occupation` ([image](https://www.stnewhorizons.org/pictures/bajor_occupation.webp))
- **Source file:** `STH_bajoran_occupation_situation_events.txt`

## Description

It appears that a notable Bajoran religious leader has started actively speaking out against our presence on Bajor, this would not normally be a cause for concern, but those spiritualistic fools have started listening to these words risking unrest amongst those working the fields and mines.

We should instruct our planetary forces to act.

## Options (4)

1. Have the leader arrested.
2. Have the leader arrested.
3. Have the leader arrested.
4. Have the leader arrested.

## Option 1 of 4: Have the leader arrested.

Button text key: `STH_occupation_situation.28.a`

### Effects

- **Target "bajoran republic":**
  - Trigger event [STH_occupation_situation.29](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.29.md) after 4 days (random delay up to 1 days)

### Triggers events

- [Vedek Arrested](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.29.md) (`STH_occupation_situation.29`)

## Option 2 of 4: Have the leader arrested.

Button text key: `STH_occupation_situation.28.a`

### Effects

- **Target "bajoran republic":**
  - Trigger event [STH_occupation_situation.30](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.30.md) after 4 days (random delay up to 1 days)

### Triggers events

- [Population Arrested](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.30.md) (`STH_occupation_situation.30`)

## Option 3 of 4: Have the leader arrested.

Button text key: `STH_occupation_situation.28.a`

### Effects

- **Target "bajoran republic":**
  - Trigger event [STH_occupation_situation.31](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.31.md) after 4 days (random delay up to 1 days)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 0.5`
- **Blocked** if
  - **For any country where:**
    - Country flag *"bajoran_republic"* is set
    - **For any owned leader where:**
      - Leader flag *"occupation_situation_religious_leader"* is set
      - Is Named Leader: **yes**

### Triggers events

- [\[BajoranReligiousLeader.GetName\] Executed](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.31.md) (`STH_occupation_situation.31`)

## Option 4 of 4: Have the leader arrested.

Button text key: `STH_occupation_situation.28.a`

### Effects

- **Target "bajoran republic":**
  - Trigger event [STH_occupation_situation.32](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.32.md) after 4 days (random delay up to 1 days)

### Triggers events

- [A message from Cardassia](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.32.md) (`STH_occupation_situation.32`)

## Triggered By (1)

Events that fire this event:

- [Religious Leader Speaks Out](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.27.md) (`STH_occupation_situation.27`) - via option 1 "A Free Bajor!"

## Triggers (4)

Events this event fires:

- [Vedek Arrested](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.29.md) (`STH_occupation_situation.29`) - from option 1
- [Population Arrested](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.30.md) (`STH_occupation_situation.30`) - from option 2
- [\[BajoranReligiousLeader.GetName\] Executed](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.31.md) (`STH_occupation_situation.31`) - from option 3
- [A message from Cardassia](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.32.md) (`STH_occupation_situation.32`) - from option 4

## Event Chain

Part of a chain of 16 events linked by triggering. Chain start: [`STH_occupation_situation.23`](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.23.md); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_occupation_situation.23`](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.23.md)
- depth 1: [Religious Leader Speaks Out](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.27.md) (`STH_occupation_situation.27`)
- depth 2: [Bajoran Dissent](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.28.md) (`STH_occupation_situation.28`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
