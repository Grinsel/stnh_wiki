# A call for help

- **Type:** Event
- **ID:** `STH_klingon_mechanics_new.311`
- **Listed in:** [Events > STH_klingon_mechanics_new](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-mechanics-new.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_mechanics_new&selectedEvent=STH_klingon_mechanics_new.311](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_mechanics_new&selectedEvent=STH_klingon_mechanics_new.311)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_klingon_mechanics_new` (faction: klingon, category: misc, 54 events)
- **Title:** A call for help (text key `STH_klingon_mechanics_new.311.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_klingonShip` ([image](https://www.stnewhorizons.org/pictures/klingonShip.webp))
- **Source file:** `STH_klingon_mechanics2.txt`

## Description

We have been called upon to fullfil our defensive pledge towards \[great_house_war_country.GetName\] as they go to war.

Should we fullfil our commitment we will join them in their defensive war.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Every War:**
  - **Where:**
    - **Any War Participant:**
      - Is the same as Target "great house war country"
    - **Using War Goal:**
      - Type: Wg House Feud
      - Owner: Defender
  - Remember this globally as target *"house_war"*

## Options (2)

1. Join the war.
2. Break the pledge.

## Option 1 of 2: Join the war.

Button text key: `STH_klingon_mechanics_new.311.a`

### Effects

- **Join War On Side:**
  - War: Event Target:House War
  - Side: Defenders

## Option 2 of 2: Break the pledge.

Button text key: `STH_klingon_mechanics_new.311.b`

### Effects

- Medium Fixed Unity Cost: **yes**
- **Target "great house war country":**
  - **Remove Opinion Modifier:**
    - Who: Event Target:Great House War Pledged Supporter
    - Modifier: Support Pledged
  - Apply opinion modifier *"opinion_house_dishonourable_action"* towards Target "great house war pledged supporter"
  - Trigger event [STH_klingon_mechanics_new.312](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.312.md) after 1 days

### Triggers events

- [Betrayed!](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.312.md) (`STH_klingon_mechanics_new.312`)

## Triggered By (1)

Events that fire this event:

- [Call for assistance](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.310.md) (`STH_klingon_mechanics_new.310`) - via option 1 "Call for aid."

## Triggers (1)

Events this event fires:

- [Betrayed!](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.312.md) (`STH_klingon_mechanics_new.312`) - from option 2

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [Call for assistance](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.310.md) (`STH_klingon_mechanics_new.310`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Call for assistance](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.310.md) (`STH_klingon_mechanics_new.310`)
- depth 1: [A call for help](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.311.md) (`STH_klingon_mechanics_new.311`) <- **this event**
- depth 2: [Betrayed!](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.312.md) (`STH_klingon_mechanics_new.312`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
