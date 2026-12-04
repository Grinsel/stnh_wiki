# nhTest.10005.name

- **Type:** Event
- **ID:** `nhTest.10005`
- **Listed in:** [Events > nhTest](https://www.stnewhorizons.org/ai/events/groups/nhtest.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=nhTest&selectedEvent=nhTest.10005](https://www.stnewhorizons.org/events.html?namespace=nhTest&selectedEvent=nhTest.10005)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `nhTest` (faction: generic, category: misc, 28 events)
- **Title:** nhTest.10005.name (as shown in the wiki's event list; text key `nhTest.10005.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `GFX_evt_smugglers_in_bar` ([image](https://www.stnewhorizons.org/pictures/smugglers_in_bar.webp))
- **Source file:** `STH_test_events.txt`

## Description

Vorta Stuff

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **For every country:**
  - **Where:**
    - **Not:** Country flag *"the_dominion"* is set
    - **Any Owned Pop Group:**
      - Species class is **Gene-Engineered**
  - **Every Owned Pop Group:**
    - **Where:**
      - **The species:**
        - Species class is **Gene-Engineered**
    - Kill Single Pop: **yes**

## Options (1)

1. purge non dominion vorta

## Option 1 of 1: purge non dominion vorta

Button text key: `purge_non_dominion_vorta`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
