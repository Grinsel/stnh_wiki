# Incoming Transmission

- **Type:** Event
- **ID:** `STH_borg.3`
- **Listed in:** [Events > STH_borg](https://www.stnewhorizons.org/ai/events/groups/sth-borg.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg&selectedEvent=STH_borg.3](https://www.stnewhorizons.org/events.html?namespace=STH_borg&selectedEvent=STH_borg.3)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_borg` (faction: borg, category: misc, 98 events)
- **Title:** Incoming Transmission (text key `STH_borg.3.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `borg_room` ([image](https://www.stnewhorizons.org/pictures/borg_room.webp))
- **Source file:** `STH_borg_mechanics_events.txt`

## Description

We are the Borg. Lower your shields and surrender your ships. We will add your biological and technological distinctiveness to our own. Your culture will adapt to service us. Resistance is futile.

## Trigger Conditions

The event can only fire if:

- Is player-controlled
- Is a normal country
- **Not:** Country flag *"borg_fc_hail"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"borg_fc_hail"*

## Options (1)

1. We will not surrender!

## Option 1 of 1: We will not surrender!

Button text key: `STH_borg.3.a`

### Effects

- **Response text:** Resistance is futile.

## Flags set by this event

`borg_fc_hail`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
