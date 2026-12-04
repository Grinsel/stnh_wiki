# Cloaking, hide and seek

- **Type:** Event
- **ID:** `sth_q_events.7060`
- **Listed in:** [Events > sth_q_events](https://www.stnewhorizons.org/ai/events/groups/sth-q-events.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_q_events&selectedEvent=sth_q_events.7060](https://www.stnewhorizons.org/events.html?namespace=sth_q_events&selectedEvent=sth_q_events.7060)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `sth_q_events` (faction: q, category: misc, 42 events)
- **Title:** Cloaking, hide and seek (text key `sth_q_events.7060.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `q_room` ([image](https://www.stnewhorizons.org/pictures/q_room.webp))
- **Source file:** `STH_q.txt`

## Description

Recent advances in Field Manipulation research have led to the invention of Cloaking Devices. These power-intensive components allow for the selective bending of light (and other forms of energy) to render a starship or other object completely invisible to the electromagnetic spectrum and most sensors, allowing our science and military vessels to hide from conventional sensors.

However, these cloaking fields will negatively affect Base Ship Speed, Hyper Jump Charge Time and Shield Hit Points while active.

Cloaked ships that remain undetected can ignore Closed Borders.

While Cloaked, our Science Ships will be capable of conducting Active Reconnaissance on foreign colonies, increasing the Intel we gain on other empires.

## Trigger Conditions

The event can only fire if:

- Is player-controlled
- Show Qtips: **yes**
- Has researched **Invisibility Barrier** OR Has researched **Raider Prototype Cloaking** OR Has researched **Early Masking Technology** OR Has researched **Holographic Chameleon Projection** OR Has researched **Holographic Projection Grid**
- **Not:** Country flag *"tutorial_cloaking_tech"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"tutorial_cloaking_tech"*

## Options (1)

1. OK

## Option 1 of 1: OK

Button text key: `OK`

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_tech_increased`

## Flags set by this event

`tutorial_cloaking_tech`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
