# Missing Trade Convoy

- **Type:** Event
- **ID:** `STH_situation.34`
- **Listed in:** [Events > STH_situation](https://www.stnewhorizons.org/ai/events/groups/sth-situation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_situation&selectedEvent=STH_situation.34](https://www.stnewhorizons.org/events.html?namespace=STH_situation&selectedEvent=STH_situation.34)

## Properties

- **Event type:** Situation (`situation_event`)
- **Namespace:** `STH_situation` (faction: generic, category: misc, 34 events)
- **Title:** Missing Trade Convoy (text key `STH_situation.34.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_bajoranWormhole_1` ([image](https://www.stnewhorizons.org/pictures/bajoranWormhole1.webp))
- **Source file:** `STH_situation_events.txt`

## Description

We have received concerning news from one of our trade convoys making their way through the Gamma Quadrant, it appears they were attacked by unknown assailants.

This follows a number of similar near misses with civilian ships traveling across the Gamma Quadrant.

## Trigger Conditions

The event can only fire if:

- Has Situation Flag: Situation Dominion War Dispute

## Options (1)

1. Who is attacking our ships?

## Option 1 of 1: Who is attacking our ships?

Button text key: `STH_situation.34.a`

### Effects

- **The owner:**
  - **Randomly choose one of:**
    - **25:**
      - Gain Alloys -350
    - **25:**
      - Gain Latinum -200
    - **25:**
      - Gain Luxuries -550
    - **25:**
      - Gain Cordrazine -90
    - **25:**
      - Gain Kemocite -190

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
