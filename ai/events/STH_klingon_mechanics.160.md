# \[popFaction.GetName\] Leadership

- **Type:** Event
- **ID:** `STH_klingon_mechanics.160`
- **Listed in:** [Events > STH_klingon_mechanics](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-mechanics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_mechanics&selectedEvent=STH_klingon_mechanics.160](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_mechanics&selectedEvent=STH_klingon_mechanics.160)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_klingon_mechanics` (faction: klingon, category: misc, 58 events)
- **Title:** \[popFaction.GetName\] Leadership (text key `STH_klingon_mechanics.160.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_qoNos` ([image](https://www.stnewhorizons.org/pictures/qoNos.webp))
- **Source file:** `STH_klingon_mechanics.txt`

## Description

Following the death of the leader of the \[popFaction.GetName\], \[factionLeader.GetName\] has been confirmed as the new house Epetai.

## Trigger Conditions

The event can only fire if:

- Is a normal country
- The source exists
- **The source:**
  - The pop faction exists
  - **The pop faction:**
    - Is Great House Faction: **yes**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - **The pop faction:**
    - Remember this as target *"popFaction"*
- Create Replacement Noble Leader: **yes**
- **Target "popFaction":**
  - Assign leader: Target "factionLeader"
- **If the following is true:**
  - **The source:**
    - Is the same as The root scope -> The leader
- **Then do:**
  - Trigger event [STH_klingon_mechanics.172](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.172.md)
- **Otherwise, if:**
  - **Not:** The leader exists
- **Then do:**
  - Trigger event [STH_klingon_mechanics.172](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.172.md)

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `STH_klingon_mechanics.160.a`

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_leader_death`

## Triggers (1)

Events this event fires:

- [\[newCouncilLeader.GetName\] Becomes \[Root.GetRulerTitle\]](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.172.md) (`STH_klingon_mechanics.172`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [\[popFaction.GetName\] Leadership](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.160.md) (`STH_klingon_mechanics.160`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [\[popFaction.GetName\] Leadership](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.160.md) (`STH_klingon_mechanics.160`) <- **this event**
- depth 1: [\[newCouncilLeader.GetName\] Becomes \[Root.GetRulerTitle\]](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.172.md) (`STH_klingon_mechanics.172`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
