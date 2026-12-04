# Iconian Invasion

- **Type:** Event
- **ID:** `sth_iconian_crisis.36`
- **Listed in:** [Events > sth_iconian_crisis](https://www.stnewhorizons.org/ai/events/groups/sth-iconian-crisis.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_iconian_crisis&selectedEvent=sth_iconian_crisis.36](https://www.stnewhorizons.org/events.html?namespace=sth_iconian_crisis&selectedEvent=sth_iconian_crisis.36)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `sth_iconian_crisis` (faction: generic, category: crisis, 34 events)
- **Title:** Iconian Invasion (text key `sth_iconian_crisis.36.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_iconianProbe` ([image](https://www.stnewhorizons.org/pictures/iconianProbe.webp))
- **Source file:** `STH_iconian_events.txt`

## Description

The ancient Iconian Empire, which many had thought had been destroyed over 200,000 years ago have returned to the Milky Way and appear ready to reclaim their fallen Empire.

## Trigger Conditions

The event can only fire if:

- Global flag *"iconian_crisis_ongoing"* is set
- **Not:** Country flag *"sth_iconian_crisis_36_cooldown"* is set

## Options (1)

1. We must prevail.

## Option 1 of 1: We must prevail.

Button text key: `sth_iconian_crisis.36.a`

### Effects

- Set country flag *"sth_iconian_crisis_36_cooldown"*

### Flags set

`sth_iconian_crisis_36_cooldown`

## Flags set by this event

`sth_iconian_crisis_36_cooldown`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
