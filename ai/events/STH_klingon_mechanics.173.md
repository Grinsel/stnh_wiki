# \[FromFrom.Leader.GetName\] Becomes \[Root.GetRulerTitle\]

- **Type:** Event
- **ID:** `STH_klingon_mechanics.173`
- **Listed in:** [Events > STH_klingon_mechanics](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-mechanics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_mechanics&selectedEvent=STH_klingon_mechanics.173](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_mechanics&selectedEvent=STH_klingon_mechanics.173)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_klingon_mechanics` (faction: klingon, category: misc, 58 events)
- **Title:** \[FromFrom.Leader.GetName\] Becomes \[Root.GetRulerTitle\] (text key `STH_klingon_mechanics.173.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_qoNos` ([image](https://www.stnewhorizons.org/pictures/qoNos.webp))
- **Source file:** `STH_klingon_mechanics.txt`

## Description

\[FromFrom.Leader.GetName\] has seized control of the High Council having slain \[From.Leader.GetName\] in honourable combat. The duel marks the end of the ongoing hostilities between the \[FromFrom.GetName\] and the \[From.GetName\].

## Trigger Conditions

The event can only fire if:

- Has valid civic: **Great Houses**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Assign leader: The source's source -> The leader

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `STH_klingon_mechanics.173.a`

### Effects

- ***Behind the scenes:***
  - **The source -> The leader:**
    - Set leader flag *"silentDeath"*
    - **Kill leader:**
      - Show Notification: **no**

### Flags set

`silentDeath`

## Flags set by this event

`silentDeath`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
