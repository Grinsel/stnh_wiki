# Cloaking Detection

- **Type:** Event
- **ID:** `sth_q_events.7061`
- **Listed in:** [Events > sth_q_events](https://www.stnewhorizons.org/ai/events/groups/sth-q-events.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_q_events&selectedEvent=sth_q_events.7061](https://www.stnewhorizons.org/events.html?namespace=sth_q_events&selectedEvent=sth_q_events.7061)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `sth_q_events` (faction: q, category: misc, 42 events)
- **Title:** Cloaking Detection (text key `sth_q_events.7061.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `q_room` ([image](https://www.stnewhorizons.org/pictures/q_room.webp))
- **Source file:** `STH_q.txt`

## Description

Recent advances in Computing research have led to the invention of Starbase buildings capable of detecting cloaked ships. Installing these high-powered external sensors on our Starbases will grant the ability to detect Cloaked fleets.

The sensitivity of these scanners can be increased by researching the next level scanner or building multiple scanners on a Starbase. With further research, we should be able to use Science Ships to further increase boost these detection capabilities. The range of these devices is limited by the starbase's Sensor Range.

## Trigger Conditions

The event can only fire if:

- Is player-controlled
- Show Qtips: **yes**
- Has researched **Graviton Field Emitting Pylons** OR Has researched **Starbase Graviton Scanner**
- **Not:** Country flag *"tutorial_tech_detection_array"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"tutorial_tech_detection_array"*

## Options (1)

1. OK

## Option 1 of 1: OK

Button text key: `OK`

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_tech_increased`

## Flags set by this event

`tutorial_tech_detection_array`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
