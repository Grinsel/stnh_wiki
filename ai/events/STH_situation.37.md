# Investigation Complete

- **Type:** Event
- **ID:** `STH_situation.37`
- **Listed in:** [Events > STH_situation](https://www.stnewhorizons.org/ai/events/groups/sth-situation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_situation&selectedEvent=STH_situation.37](https://www.stnewhorizons.org/events.html?namespace=STH_situation&selectedEvent=STH_situation.37)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_situation` (faction: generic, category: misc, 34 events)
- **Title:** Investigation Complete (text key `STH_situation.37.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_federationCouncil` ([image](https://www.stnewhorizons.org/pictures/federationCouncil.webp))
- **Source file:** `STH_situation_events.txt`

## Description

We have completed our investigation and returned our findings to \[dominion_war_situation_mw.GetName\]. It seems that their ships have indeed been targetted by forces from the Dominion. Our security experts recommend providing additional defenses for all ships going close to Dominion space, but this is unlikely to calm the building tensions.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Subject:**
  - **Where:**
    - Country flag *"dominion_war_situation_mw"* is set
  - Remove country flag *"dominion_war_situation_mw"*

## Options (1)

1. Worrying.

## Option 1 of 1: Worrying.

Button text key: `STH_situation.37.a`

### Effects

- **The owner:**
  - Huge Fixed Unity Reward: **yes**
  - **Random Subject:**
    - **Where:**
      - Country flag *"dominion_war_situation_mw"* is set
    - Apply opinion modifier *"opinion_large_boost"* towards Target "united federation of planets"
    - Remove country flag *"dominion_war_situation_mw"*

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
