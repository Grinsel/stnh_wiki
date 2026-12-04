# Subterranean Nullzone

- **Type:** Event
- **ID:** `STH_abronath_site.105`
- **Listed in:** [Events > STH_abronath_site](https://www.stnewhorizons.org/ai/events/groups/sth-abronath-site.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_abronath_site&selectedEvent=STH_abronath_site.105](https://www.stnewhorizons.org/events.html?namespace=STH_abronath_site&selectedEvent=STH_abronath_site.105)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_abronath_site` (faction: generic, category: misc, 24 events)
- **Title:** Subterranean Nullzone (text key `STH_abronath_site.105.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_undergroundTunnels` ([image](https://www.stnewhorizons.org/pictures/undergroundTunnels.webp))
- **Source file:** `STH_abronath_site_event.txt`

## Description

Large amounts of records and partially destroyed writings exist within the larger building, providing an insight into the civilisation that once lived upon this world. Inside the large structure lies a chamber surrounded by what can only be translated as warnings or cautions - and one word repeated over and over - 'Abronath'. Lying within this chamber, it's part of a strange artifact, unlike many of the others that permeate this city. It appears as if it's been struck by an energy weapon, and is only partially intact.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Set Site Progress Locked: **yes**

## Options (1)

1. Interesting.

## Option 1 of 1: Interesting.

Button text key: `STH_abronath_site.105.a`

### Effects

- ***Behind the scenes:***
  - **The owner:**
    - **Randomly choose one of:**
      - **1:**
        - Trigger event [STH_abronath_site.106](https://www.stnewhorizons.org/ai/events/STH_abronath_site.106.md) after 360 days (random delay up to 90 days)
      - **1:**
        - Trigger event [STH_abronath_site.107](https://www.stnewhorizons.org/ai/events/STH_abronath_site.107.md) after 360 days (random delay up to 90 days)
      - **1:**
        - Trigger event [STH_abronath_site.108](https://www.stnewhorizons.org/ai/events/STH_abronath_site.108.md) after 360 days (random delay up to 90 days)

### Triggers events

- [Social Butterfly](https://www.stnewhorizons.org/ai/events/STH_abronath_site.106.md) (`STH_abronath_site.106`)
- [Social Butterfly](https://www.stnewhorizons.org/ai/events/STH_abronath_site.107.md) (`STH_abronath_site.107`)
- [Social Butterfly](https://www.stnewhorizons.org/ai/events/STH_abronath_site.108.md) (`STH_abronath_site.108`)

## After Effects

Executed after the player has picked an option (whichever it is):

- **The source:**
  - Set Site Progress Locked: **no**

## Triggers (3)

Events this event fires:

- [Social Butterfly](https://www.stnewhorizons.org/ai/events/STH_abronath_site.106.md) (`STH_abronath_site.106`) - from option 1
- [Social Butterfly](https://www.stnewhorizons.org/ai/events/STH_abronath_site.107.md) (`STH_abronath_site.107`) - from option 1
- [Social Butterfly](https://www.stnewhorizons.org/ai/events/STH_abronath_site.108.md) (`STH_abronath_site.108`) - from option 1

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [Subterranean Nullzone](https://www.stnewhorizons.org/ai/events/STH_abronath_site.105.md) (`STH_abronath_site.105`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Subterranean Nullzone](https://www.stnewhorizons.org/ai/events/STH_abronath_site.105.md) (`STH_abronath_site.105`) <- **this event**
- depth 1: [Social Butterfly](https://www.stnewhorizons.org/ai/events/STH_abronath_site.106.md) (`STH_abronath_site.106`)
- depth 1: [Social Butterfly](https://www.stnewhorizons.org/ai/events/STH_abronath_site.107.md) (`STH_abronath_site.107`)
- depth 1: [Social Butterfly](https://www.stnewhorizons.org/ai/events/STH_abronath_site.108.md) (`STH_abronath_site.108`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
