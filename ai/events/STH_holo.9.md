# Holographic Breakthrough

- **Type:** Event
- **ID:** `STH_holo.9`
- **Listed in:** [Events > STH_holo](https://www.stnewhorizons.org/ai/events/groups/sth-holo.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_holo&selectedEvent=STH_holo.9](https://www.stnewhorizons.org/events.html?namespace=STH_holo&selectedEvent=STH_holo.9)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_holo` (faction: generic, category: misc, 19 events)
- **Title:** Holographic Breakthrough (text key `STH_holo.9.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_holodeck3` ([image](https://www.stnewhorizons.org/pictures/holodeck3.webp))
- **Source file:** `STH_holo_events.txt`

## Description

A Holographic Environment Simulator, or holodeck for short, is a form of holo technology. They can be installed aboard starships and in localised areas creating skilled holographic artisans within the commercial sector.

A tradition is available so we can continue the development of our holographic program.

## Trigger Conditions

The event can only fire if:

- Uses Holographic Technology: **yes**
- Has Active Tradition: Tr Holographic Adopt OR Has adopted tradition **Tr Holographic Adopt**
- Last Increased Tech: Holodeck

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `sth_understood`

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_tech_increased`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
