# STH_traditions.21

- **Type:** Event
- **ID:** `STH_traditions.21`
- **Listed in:** [Events > STH_traditions](https://www.stnewhorizons.org/ai/events/groups/sth-traditions.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_traditions&selectedEvent=STH_traditions.21](https://www.stnewhorizons.org/events.html?namespace=STH_traditions&selectedEvent=STH_traditions.21)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_traditions` (faction: generic, category: misc, 22 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_tradition_events.txt`

## Trigger Conditions

The event can only fire if:

- Country flag *"ferengi_alliance"* is set
- Has Active Tradition: Every Man Has His Price OR Has adopted tradition **Every Man Has His Price**
- **FromFrom:**
  - Ship class is **Military Ship**
  - **The fleet:**
    - The leader exists
    - **The leader:**
      - Has Total Skill: more than 4

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Randomly choose one of:**
  - **15:**
    - Large Fixed Latinum Reward: **yes**
  - **15:**
    - Small Plus Fixed Energy Reward: **yes**
  - **15:**
    - Tiny Plus Fixed Alloys Reward: **yes**
  - **15:**
    - Tiny Fixed Minerals Reward: **yes**
  - **15:**
    - Medium Fixed Deuterium Reward: **yes**
  - **15:**
    - Medium Fixed Duranium Reward: **yes**
  - **15:**
    - Medium Fixed Dilithium Reward: **yes**

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_ship_destroyed_perp`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
