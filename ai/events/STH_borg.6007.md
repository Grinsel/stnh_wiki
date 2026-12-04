# Vessel Sabotaged

- **Type:** Event
- **ID:** `STH_borg.6007`
- **Listed in:** [Events > STH_borg](https://www.stnewhorizons.org/ai/events/groups/sth-borg.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg&selectedEvent=STH_borg.6007](https://www.stnewhorizons.org/events.html?namespace=STH_borg&selectedEvent=STH_borg.6007)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_borg` (faction: borg, category: misc, 98 events)
- **Title:** Vessel Sabotaged (text key `STH_borg.6007.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_borgExplosion` ([image](https://www.stnewhorizons.org/pictures/borg_explosion.webp))
- **Source file:** `STH_borg_mechanics_events.txt`

## Description

Warning! Before the enemy ship self-destructed, its crew managed to upload a virus into the neuroprocessor of a defeated drone. This virus was inadvertently transmitted back to \[borg_assimilator_vessel.GetName\], causing it to explode. The offending code has been isolated and removed. We will adapt to this loss.

## Trigger Conditions

The event can only fire if:

- Is Borg Empire: **yes**

## Options (1)

1. Resistance is Futile.

## Option 1 of 1: Resistance is Futile.

Button text key: `STH_borg.6007.a`

### Effects

- **Target "borg assimilator vessel":**
  - Destroy Ship: THIS

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
