# Broken Spire

- **Type:** Event
- **ID:** `STH_abronath_site.305`
- **Listed in:** [Events > STH_abronath_site](https://www.stnewhorizons.org/ai/events/groups/sth-abronath-site.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_abronath_site&selectedEvent=STH_abronath_site.305](https://www.stnewhorizons.org/events.html?namespace=STH_abronath_site&selectedEvent=STH_abronath_site.305)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_abronath_site` (faction: generic, category: misc, 24 events)
- **Title:** Broken Spire (text key `STH_abronath_site.305.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_undergroundTunnels` ([image](https://www.stnewhorizons.org/pictures/undergroundTunnels.webp))
- **Source file:** `STH_abronath_site_event.txt`

## Description

Warnings and danger signs appear to surround this chamber, which appears to not be a control room but instead an activation chamber of some sorts. Mostly intact due to the strange absence of any bacteria which may have degraded the systems, this room could contain a wealth of knowledge.

One strange artifact does stand out though, one that appears to have been broken - all references point to this being something called the 'Abronath'.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Set Site Progress Locked: **yes**

## Options (1)

1. Interesting.

## Option 1 of 1: Interesting.

Button text key: `STH_abronath_site.305.a`

### Effects

- ***Behind the scenes:***
  - **The owner:**
    - **Randomly choose one of:**
      - **1:**
        - Trigger event [STH_abronath_site.306](https://www.stnewhorizons.org/ai/events/STH_abronath_site.306.md) after 360 days (random delay up to 90 days)
      - **1:**
        - Trigger event [STH_abronath_site.307](https://www.stnewhorizons.org/ai/events/STH_abronath_site.307.md) after 360 days (random delay up to 90 days)
      - **1:**
        - Trigger event [STH_abronath_site.308](https://www.stnewhorizons.org/ai/events/STH_abronath_site.308.md) after 360 days (random delay up to 90 days)

### Triggers events

- [Re-engineering the Engineering](https://www.stnewhorizons.org/ai/events/STH_abronath_site.306.md) (`STH_abronath_site.306`)
- [Re-engineering the Engineering](https://www.stnewhorizons.org/ai/events/STH_abronath_site.307.md) (`STH_abronath_site.307`)
- [Re-engineering the Engineering](https://www.stnewhorizons.org/ai/events/STH_abronath_site.308.md) (`STH_abronath_site.308`)

## After Effects

Executed after the player has picked an option (whichever it is):

- **The source:**
  - Set Site Progress Locked: **no**

## Triggers (3)

Events this event fires:

- [Re-engineering the Engineering](https://www.stnewhorizons.org/ai/events/STH_abronath_site.306.md) (`STH_abronath_site.306`) - from option 1
- [Re-engineering the Engineering](https://www.stnewhorizons.org/ai/events/STH_abronath_site.307.md) (`STH_abronath_site.307`) - from option 1
- [Re-engineering the Engineering](https://www.stnewhorizons.org/ai/events/STH_abronath_site.308.md) (`STH_abronath_site.308`) - from option 1

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [Broken Spire](https://www.stnewhorizons.org/ai/events/STH_abronath_site.305.md) (`STH_abronath_site.305`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Broken Spire](https://www.stnewhorizons.org/ai/events/STH_abronath_site.305.md) (`STH_abronath_site.305`) <- **this event**
- depth 1: [Re-engineering the Engineering](https://www.stnewhorizons.org/ai/events/STH_abronath_site.306.md) (`STH_abronath_site.306`)
- depth 1: [Re-engineering the Engineering](https://www.stnewhorizons.org/ai/events/STH_abronath_site.307.md) (`STH_abronath_site.307`)
- depth 1: [Re-engineering the Engineering](https://www.stnewhorizons.org/ai/events/STH_abronath_site.308.md) (`STH_abronath_site.308`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
