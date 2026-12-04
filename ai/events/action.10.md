# Encounter in \[From.From.From.GetName\]

- **Type:** Event
- **ID:** `action.10`
- **Listed in:** [Events > action](https://www.stnewhorizons.org/ai/events/groups/action.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=action&selectedEvent=action.10](https://www.stnewhorizons.org/events.html?namespace=action&selectedEvent=action.10)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `action` (faction: generic, category: misc, 78 events)
- **Title:** Encounter in \[From.From.From.GetName\] (text key `action.10.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROMFROMFROM`
- **Picture:** `GFX_evt_star_chart` ([image](https://www.stnewhorizons.org/pictures/star_chart.webp))
- **Source file:** `on_action_events.txt`

## Description

We have encountered some form of alien vessels in the \[From.From.From.GetName\] System! These strange objects have been flagged as \[From.GetName\] until we can learn more about them.

We should proceed with caution...

## Trigger Conditions

The event can only fire if:

- Is a normal country
- The capital planet exists
- Global flag *"game_started"* is set
- **Not:** Country flag *"day_0"* is set
- **The source:**
  - **Not:** Country flag *"day_0"* is set
- **FROM:**
  - Is a normal country
- **None of the following:**
  - Country flag *"has_communications"* is set
  - *@from = true*

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The capital planet:**
  - Remember this as target *"pc_home"*
- **The source:**
  - **Enable special project:**
    - Name: Investigate \[Prev.From.GetName\]
    - Location: Event Target:Pc Home
    - Owner: ROOT

## Options (1)

1. Interesting.

## Option 1 of 1: Interesting.

Button text key: `action.10.a`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
