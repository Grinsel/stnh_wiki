# Chroniton Frequency Exploited

- **Type:** Event
- **ID:** `sth_krenim_flavour.62`
- **Listed in:** [Events > sth_krenim_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-krenim-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_krenim_flavour&selectedEvent=sth_krenim_flavour.62](https://www.stnewhorizons.org/events.html?namespace=sth_krenim_flavour&selectedEvent=sth_krenim_flavour.62)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `sth_krenim_flavour` (faction: generic, category: misc, 23 events)
- **Title:** Chroniton Frequency Exploited (text key `sth_krenim_flavour.62.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_krenim_2` ([image](https://www.stnewhorizons.org/pictures/krenim_2.webp))
- **Source file:** `STH_krenim_flavour_events.txt`

## Description

Our scientists have managed to retrospectively decode the frequency of the Krenim Time Ship which will reduce its weapons damage and shield strength against our weapons for a short duration, before the Krenim modify their temporal frequency. We should use this opportunity to attack the ship before our advantage expires.

## Options (1)

1. Excellent News.

## Option 1 of 1: Excellent News.

Button text key: `sth_krenim_flavour.62.a`

### Effects

- **Pick a random country:**
  - **Where:**
    - Country flag *"krenim_imperium"* is set
  - Trigger event [sth_krenim_flavour.62](https://www.stnewhorizons.org/ai/events/sth_krenim_flavour.62.md) after 1 days
  - **Pick a random owned ship:**
    - **Where:**
      - Ship size is **Time Ship**
    - Apply modifier **"Chroniton Frequency Decrypted"** for 180 days

### Triggers events

- [Chroniton Frequency Exploited](https://www.stnewhorizons.org/ai/events/sth_krenim_flavour.62.md) (`sth_krenim_flavour.62`)

## Triggered By (1)

Events that fire this event:

- [Chroniton Frequency Exploited](https://www.stnewhorizons.org/ai/events/sth_krenim_flavour.62.md) (`sth_krenim_flavour.62`) - via option 1 "Excellent News."

## Triggers (1)

Events this event fires:

- [Chroniton Frequency Exploited](https://www.stnewhorizons.org/ai/events/sth_krenim_flavour.62.md) (`sth_krenim_flavour.62`) - from option 1

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
