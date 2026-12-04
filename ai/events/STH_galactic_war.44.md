# Proposed DMZ

- **Type:** Event
- **ID:** `STH_galactic_war.44`
- **Listed in:** [Events > STH_galactic_war](https://www.stnewhorizons.org/ai/events/groups/sth-galactic-war.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_galactic_war&selectedEvent=STH_galactic_war.44](https://www.stnewhorizons.org/events.html?namespace=STH_galactic_war&selectedEvent=STH_galactic_war.44)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_galactic_war` (faction: generic, category: war, 103 events)
- **Title:** Proposed DMZ (text key `STH_galactic_war.44.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_ufp_card_war_1` ([image](https://www.stnewhorizons.org/pictures/ufp_card_war.webp))
- **Source file:** `STH_galactic_war_events.txt`

## Description

Relations with the \[From.GetName\] have been strained as a result of the recent border war. As such, \[From.GetRulerTitle\] \[From.GetRulerName\] of the \[From.GetName\] has proposed the establishment of a DMZ along the shared border, lasting for a period of 15 years.

Note: Systems along the border of both the \[Root.GetName\] and the \[From.GetName\] will be temporarily ceded to establish the Zone.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"cardassian_union"* is set
  - Remember this as target *"car_country"*

## Options (2)

1. Accept the proposal.
2. Reject the proposal.

## Option 1 of 2: Accept the proposal.

Button text key: `theFederation.154.a`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_galactic_war.49](https://www.stnewhorizons.org/ai/events/STH_galactic_war.49.md)
- **Pick a random country:**
  - **Where:**
    - Country flag *"united_federation_of_planets"* is set
  - Trigger event [STH_galactic_war.135](https://www.stnewhorizons.org/ai/events/STH_galactic_war.135.md) after 2 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 1`
- **More likely (x3)** if Global flag *"galactic_war_YES"* is set

### Triggers events

- [`STH_galactic_war.49`](https://www.stnewhorizons.org/ai/events/STH_galactic_war.49.md)
- [DMZ Created](https://www.stnewhorizons.org/ai/events/STH_galactic_war.135.md) (`STH_galactic_war.135`)

## Option 2 of 2: Reject the proposal.

Button text key: `theFederation.154.b`

### Effects

- ***Behind the scenes:***
  - **Target "car country":**
    - Trigger event [STH_galactic_war.46](https://www.stnewhorizons.org/ai/events/STH_galactic_war.46.md)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 1`

### Triggers events

- [\[Root.GetName\] - \[From.GetName\] Neutral Zone Rejected](https://www.stnewhorizons.org/ai/events/STH_galactic_war.46.md) (`STH_galactic_war.46`)

## Triggered By (1)

Events that fire this event:

- [Time to set up a demilitarized zone](https://www.stnewhorizons.org/ai/events/STH_galactic_war.40.md) (`STH_galactic_war.40`) - via option 3 "Set up a zone for 100 years."

## Triggers (3)

Events this event fires:

- [\[Root.GetName\] - \[From.GetName\] Neutral Zone Rejected](https://www.stnewhorizons.org/ai/events/STH_galactic_war.46.md) (`STH_galactic_war.46`) - from option 2
- [`STH_galactic_war.49`](https://www.stnewhorizons.org/ai/events/STH_galactic_war.49.md) - from option 1
- [DMZ Created](https://www.stnewhorizons.org/ai/events/STH_galactic_war.135.md) (`STH_galactic_war.135`) - from option 1

## Event Chain

Part of a chain of 16 events linked by triggering. Chain start: [The final straw](https://www.stnewhorizons.org/ai/events/STH_galactic_war.26.md) (`STH_galactic_war.26`); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [The final straw](https://www.stnewhorizons.org/ai/events/STH_galactic_war.26.md) (`STH_galactic_war.26`)
- depth 1: [A declaration of War](https://www.stnewhorizons.org/ai/events/STH_galactic_war.27.md) (`STH_galactic_war.27`)
- depth 2: [Time to set up a demilitarized zone](https://www.stnewhorizons.org/ai/events/STH_galactic_war.40.md) (`STH_galactic_war.40`)
- depth 3: [Proposed DMZ](https://www.stnewhorizons.org/ai/events/STH_galactic_war.44.md) (`STH_galactic_war.44`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
