# Flagship 3-Year Mission Year 2: Strange Events

- **Type:** Event
- **ID:** `STH_expedition_4.458`
- **Listed in:** [Events > STH_expedition_4](https://www.stnewhorizons.org/ai/events/groups/sth-expedition-4.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_expedition_4&selectedEvent=STH_expedition_4.458](https://www.stnewhorizons.org/events.html?namespace=STH_expedition_4&selectedEvent=STH_expedition_4.458)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_expedition_4` (faction: generic, category: misc, 96 events)
- **Title:** Flagship 3-Year Mission Year 2: Strange Events (text key `STH_expedition.458.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_lonelyAmong1` ([image](https://www.stnewhorizons.org/pictures/lonely_among1.webp))
- **Source file:** `STH_expedition_events_4.txt`

## Description

A few days have passed since scanning the cloud in space and the number of strange events have been reported on the ship, unexplained malfunctions and crew members reporting gaps in time. Suddenly \[sth_expedition_Leader_flag.GetName\] appears on the bridge and alters the ships course, back to the travelling cloud!

## Trigger Conditions

The event can only fire if:

- **Not:** Country flag *"sth_expedition_recalled"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"sth_expedition_hero_Leader_1"* is set
  - Remember this as target *"sth_expedition_hero_Leader_1"*

## Options (1)

1. Excellent.

## Option 1 of 1: Excellent.

Button text key: `STH_expedition.456.a`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
