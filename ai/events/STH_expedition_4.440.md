# Flagship 3-Year Mission Year 1: Diplomatic Envoy

- **Type:** Event
- **ID:** `STH_expedition_4.440`
- **Listed in:** [Events > STH_expedition_4](https://www.stnewhorizons.org/ai/events/groups/sth-expedition-4.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_expedition_4&selectedEvent=STH_expedition_4.440](https://www.stnewhorizons.org/events.html?namespace=STH_expedition_4&selectedEvent=STH_expedition_4.440)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_expedition_4` (faction: generic, category: misc, 96 events)
- **Title:** Flagship 3-Year Mission Year 1: Diplomatic Envoy (text key `STH_expedition.440.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_alienLeader` ([image](https://www.stnewhorizons.org/pictures/alienLeader.webp))
- **Source file:** `STH_expedition_events_4.txt`

## Description

We have been asked to provide a diplomatic envoy service between two species that have been hostile for many years. As \[sth_expedition_Leader_flag.GetLeaderName\] stands in a grand chamber in front of the Alien leader, who demands to know why they should accept any offering from their rivals.

## Trigger Conditions

The event can only fire if:

- **Not:** Country flag *"sth_expedition_recalled"* is set

## Options (3)

1. Offer a gift.
2. Attempt a diplomatic approach.
3. Demand a solution.

## Option 1 of 3: Offer a gift.

Button text key: `STH_expedition.440.a`

### Requires

The option can only be picked if:

- Has Minerals: Amount: at least 2500

### Effects

- Massive Fixed Minerals Cost: **yes**
- **Randomly choose one of:**
  - **50:**
    - Trigger event [STH_expedition_4.441](https://www.stnewhorizons.org/ai/events/STH_expedition_4.441.md) after 20 days (random delay up to 10 days)
  - **50:**
    - Trigger event [STH_expedition_4.442](https://www.stnewhorizons.org/ai/events/STH_expedition_4.442.md) after 20 days (random delay up to 10 days)

### Triggers events

- [Flagship 3-Year Mission Year 1: Diplomatic Envoy](https://www.stnewhorizons.org/ai/events/STH_expedition_4.441.md) (`STH_expedition_4.441`)
- [Flagship 3-Year Mission Year 1: Diplomatic Envoy](https://www.stnewhorizons.org/ai/events/STH_expedition_4.442.md) (`STH_expedition_4.442`)

## Option 2 of 3: Attempt a diplomatic approach.

Button text key: `STH_expedition.440.b`

### Requires

The option can only be picked if:

- Has Influence: Amount: at least 100

### Effects

- Medium Fixed Influence Cost: **yes**
- **Randomly choose one of:**
  - **80:**
    - Trigger event [STH_expedition_4.443](https://www.stnewhorizons.org/ai/events/STH_expedition_4.443.md) after 30 days (random delay up to 10 days)
  - **20:**
    - Trigger event [STH_expedition_4.444](https://www.stnewhorizons.org/ai/events/STH_expedition_4.444.md) after 30 days (random delay up to 10 days)

### Triggers events

- [Flagship 3-Year Mission Year 1: Diplomatic Envoy](https://www.stnewhorizons.org/ai/events/STH_expedition_4.443.md) (`STH_expedition_4.443`)
- [Flagship 3-Year Mission Year 1: Diplomatic Envoy](https://www.stnewhorizons.org/ai/events/STH_expedition_4.444.md) (`STH_expedition_4.444`)

## Option 3 of 3: Demand a solution.

Button text key: `STH_expedition.440.c`

### Effects

- **Randomly choose one of:**
  - **40:**
    - Trigger event [STH_expedition_4.445](https://www.stnewhorizons.org/ai/events/STH_expedition_4.445.md) after 30 days (random delay up to 10 days)
  - **60:**
    - Trigger event [STH_expedition_4.446](https://www.stnewhorizons.org/ai/events/STH_expedition_4.446.md) after 30 days (random delay up to 10 days)

### Triggers events

- [Flagship 3-Year Mission Year 1: Diplomatic Envoy](https://www.stnewhorizons.org/ai/events/STH_expedition_4.445.md) (`STH_expedition_4.445`)
- [Flagship 3-Year Mission Year 1: Diplomatic Envoy](https://www.stnewhorizons.org/ai/events/STH_expedition_4.446.md) (`STH_expedition_4.446`)

## Triggered By (1)

Events that fire this event:

- [`STH_expedition_4.410`](https://www.stnewhorizons.org/ai/events/STH_expedition_4.410.md) - via its own effects (not a specific option)

## Triggers (6)

Events this event fires:

- [Flagship 3-Year Mission Year 1: Diplomatic Envoy](https://www.stnewhorizons.org/ai/events/STH_expedition_4.441.md) (`STH_expedition_4.441`) - from option 1
- [Flagship 3-Year Mission Year 1: Diplomatic Envoy](https://www.stnewhorizons.org/ai/events/STH_expedition_4.442.md) (`STH_expedition_4.442`) - from option 1
- [Flagship 3-Year Mission Year 1: Diplomatic Envoy](https://www.stnewhorizons.org/ai/events/STH_expedition_4.443.md) (`STH_expedition_4.443`) - from option 2
- [Flagship 3-Year Mission Year 1: Diplomatic Envoy](https://www.stnewhorizons.org/ai/events/STH_expedition_4.444.md) (`STH_expedition_4.444`) - from option 2
- [Flagship 3-Year Mission Year 1: Diplomatic Envoy](https://www.stnewhorizons.org/ai/events/STH_expedition_4.445.md) (`STH_expedition_4.445`) - from option 3
- [Flagship 3-Year Mission Year 1: Diplomatic Envoy](https://www.stnewhorizons.org/ai/events/STH_expedition_4.446.md) (`STH_expedition_4.446`) - from option 3

## Event Chain

Part of a chain of 50 events linked by triggering. Chain start: [Flagship 3-Year Mission Year 3: Trader](https://www.stnewhorizons.org/ai/events/STH_expedition.486.md) (`STH_expedition.486`); this event is at depth 7.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Flagship 3-Year Mission Year 3: Trader](https://www.stnewhorizons.org/ai/events/STH_expedition.486.md) (`STH_expedition.486`)
- depth 1: [Flagship 3-Year Mission Year 3: Home](https://www.stnewhorizons.org/ai/events/STH_expedition.600.md) (`STH_expedition.600`)
- depth 2: [Flagship 3-Year Mission Year 3: Attacked](https://www.stnewhorizons.org/ai/events/STH_expedition_4.482.md) (`STH_expedition_4.482`)
- depth 3: [Flagship 3-Year Mission Year 3: Attacked](https://www.stnewhorizons.org/ai/events/STH_expedition_4.481.md) (`STH_expedition_4.481`)
- depth 4: [`STH_expedition_4.420`](https://www.stnewhorizons.org/ai/events/STH_expedition_4.420.md)
- depth 5: [Flagship 3-Year Mission Year 1: Planet Survey](https://www.stnewhorizons.org/ai/events/STH_expedition_4.430.md) (`STH_expedition_4.430`)
- depth 6: [`STH_expedition_4.410`](https://www.stnewhorizons.org/ai/events/STH_expedition_4.410.md)
- depth 7: [Flagship 3-Year Mission Year 1: Diplomatic Envoy](https://www.stnewhorizons.org/ai/events/STH_expedition_4.440.md) (`STH_expedition_4.440`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
