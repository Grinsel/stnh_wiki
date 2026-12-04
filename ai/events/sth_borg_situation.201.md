# No Active Borg Drones Detected

- **Type:** Event
- **ID:** `sth_borg_situation.201`
- **Listed in:** [Events > sth_borg_situation](https://www.stnewhorizons.org/ai/events/groups/sth-borg-situation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_borg_situation&selectedEvent=sth_borg_situation.201](https://www.stnewhorizons.org/events.html?namespace=sth_borg_situation&selectedEvent=sth_borg_situation.201)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `sth_borg_situation` (faction: borg, category: misc, 15 events)
- **Title:** No Active Borg Drones Detected (text key `sth_borg_situation.201.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_borgDeassimilation1` ([image](https://www.stnewhorizons.org/pictures/borgDeassimilation1.webp))
- **Source file:** `STH_borg_situation_events.txt`

## Description

Our planetary authorities have now confirmed there are no longer any active Borg drones within our borders. The situation can now be considered resolved for now.

## Trigger Conditions

The event can only fire if:

- Is not an Assimilator
- **Any Situation:**
  - Is Situation Type: Borg De-assimilation Operation
- **Any Controlled Planet:**
  - Is a colony
  - **Any Owned Pop Group:**
    - Is Assimilated Species: **no**

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `sth_understood`

### Effects

- **Random Situation:**
  - **Where:**
    - Is Situation Type: Borg De-assimilation Operation
  - Abort Situation: This
- *Log: "\[This.GetName\] - situation_borg_deassimilation aborted"*

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_bi_yearly_pulse_country`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
