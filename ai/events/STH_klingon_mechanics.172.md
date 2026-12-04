# \[newCouncilLeader.GetName\] Becomes \[Root.GetRulerTitle\]

- **Type:** Event
- **ID:** `STH_klingon_mechanics.172`
- **Listed in:** [Events > STH_klingon_mechanics](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-mechanics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_mechanics&selectedEvent=STH_klingon_mechanics.172](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_mechanics&selectedEvent=STH_klingon_mechanics.172)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_klingon_mechanics` (faction: klingon, category: misc, 58 events)
- **Title:** \[newCouncilLeader.GetName\] Becomes \[Root.GetRulerTitle\] (text key `STH_klingon_mechanics.172.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_qoNos` ([image](https://www.stnewhorizons.org/pictures/qoNos.webp))
- **Source file:** `STH_klingon_mechanics.txt`

## Description

Following the death of the previous \[Root.GetRulerTitle\], \[newCouncilLeader.GetName\] of the \[newCouncilFaction.GetName\] has been chosen to lead the High Council.

## Trigger Conditions

The event can only fire if:

- Has valid civic: **Great Houses**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Pop Faction:**
  - **Where:**
    - The leader exists
    - Is Great House Faction: **yes**
  - **Weights:**
    - `base = 10`
    - **Modifier:**
      - `add = 20`
      - Support: at least 0.1
    - **Modifier:**
      - `add = 20`
      - Support: at least 0.2
    - **Modifier:**
      - `add = 20`
      - Support: at least 0.3
    - **Modifier:**
      - `add = 20`
      - Support: at least 0.4
    - **Modifier:**
      - `add = 20`
      - Support: at least 0.5
  - **Pick a random country:**
    - **Where:**
      - The leader exists
      - Is Great House Country: **yes**
      - Country flag *"houseCountry:@prev"* is set
    - **Ruler:**
      - Remember this as target *"newCouncilLeader"*
    - Remember this as target *"newCouncilFaction"*

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `STH_klingon_mechanics.172.a`

### Effects

- Assign leader: Target "newCouncilLeader"

## Triggered By (1)

Events that fire this event:

- [\[popFaction.GetName\] Leadership](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.160.md) (`STH_klingon_mechanics.160`) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [\[popFaction.GetName\] Leadership](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.160.md) (`STH_klingon_mechanics.160`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [\[popFaction.GetName\] Leadership](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.160.md) (`STH_klingon_mechanics.160`)
- depth 1: [\[newCouncilLeader.GetName\] Becomes \[Root.GetRulerTitle\]](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.172.md) (`STH_klingon_mechanics.172`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
