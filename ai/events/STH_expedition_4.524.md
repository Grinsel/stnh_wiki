# Diplomatic Conference Rejected

- **Type:** Event
- **ID:** `STH_expedition_4.524`
- **Listed in:** [Events > STH_expedition_4](https://www.stnewhorizons.org/ai/events/groups/sth-expedition-4.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_expedition_4&selectedEvent=STH_expedition_4.524](https://www.stnewhorizons.org/events.html?namespace=STH_expedition_4&selectedEvent=STH_expedition_4.524)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_expedition_4` (faction: generic, category: misc, 96 events)
- **Title:** Diplomatic Conference Rejected (text key `STH_expedition_4.524.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_diplomacy_good` ([image](https://www.stnewhorizons.org/pictures/diplomacy_good.webp))
- **Source file:** `STH_expedition_events_4.txt`

## Description

Despite the best efforts of \[sth_expedition_hero_Leader_1.GetName\] and their crew, it appears \[STH_expedition_4_rival_2.GetName\] are unwilling to engage in talks with their rivals, it seems that they are not interesting in talking with their foes.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"STH_expedition_4_rival_1"* is set
  - Remember this as target *"STH_expedition_4_rival_1"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"STH_expedition_4_rival_2"* is set
  - Remember this as target *"STH_expedition_4_rival_2"*
- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"sth_expedition_hero_Leader_1"* is set
  - Remember this as target *"sth_expedition_hero_Leader_1"*

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `theFederation.127.a`

## Triggered By (1)

Events that fire this event:

- [Diplomatic Conference.](https://www.stnewhorizons.org/ai/events/STH_expedition_4.522.md) (`STH_expedition_4.522`) - via option 2 "Refuse."

## Event Chain

Part of a chain of 18 events linked by triggering. Chain start: [`STH_expedition_4.426`](https://www.stnewhorizons.org/ai/events/STH_expedition_4.426.md); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_expedition_4.426`](https://www.stnewhorizons.org/ai/events/STH_expedition_4.426.md)
- depth 1: [Diplomatic Conference](https://www.stnewhorizons.org/ai/events/STH_expedition_4.520.md) (`STH_expedition_4.520`)
- depth 2: [Diplomatic Conference](https://www.stnewhorizons.org/ai/events/STH_expedition_4.521.md) (`STH_expedition_4.521`)
- depth 3: [Diplomatic Conference.](https://www.stnewhorizons.org/ai/events/STH_expedition_4.522.md) (`STH_expedition_4.522`)
- depth 4: [Diplomatic Conference Rejected](https://www.stnewhorizons.org/ai/events/STH_expedition_4.524.md) (`STH_expedition_4.524`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
