# Strategic Node Lost

- **Type:** Event
- **ID:** `STH_borg_flavour.9500`
- **Listed in:** [Events > STH_borg_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-borg-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg_flavour&selectedEvent=STH_borg_flavour.9500](https://www.stnewhorizons.org/events.html?namespace=STH_borg_flavour&selectedEvent=STH_borg_flavour.9500)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_borg_flavour` (faction: borg, category: misc, 1 events)
- **Title:** Strategic Node Lost (text key `STH_borg_flavour.9500.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_borgUnicomplex1` ([image](https://www.stnewhorizons.org/pictures/borgUnicomplex1.webp))
- **Source file:** `STH_borg_flavour_events.txt`

## Description

A strategic world has been lost. The Collective will adapt its tactical parameters and restore efficiency.

## Trigger Conditions

The event can only fire if:

- Is Borg Empire: **yes**
- **Not:** Country flag *"sth_borg_strategic_setback_cooldown"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"sth_borg_strategic_setback_cooldown"* (5 years)
- Apply modifier **"Strategic Recalibration"** for 720 days

## Options (1)

1. Adaptation is inevitable.

## Option 1 of 1: Adaptation is inevitable.

Button text key: `STH_borg_flavour.9500.a`

## Flags set by this event

`sth_borg_strategic_setback_cooldown`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
