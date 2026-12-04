# Holographic Breakthrough

- **Type:** Event
- **ID:** `STH_holo.11`
- **Listed in:** [Events > STH_holo](https://www.stnewhorizons.org/ai/events/groups/sth-holo.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_holo&selectedEvent=STH_holo.11](https://www.stnewhorizons.org/events.html?namespace=STH_holo&selectedEvent=STH_holo.11)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_holo` (faction: generic, category: misc, 19 events)
- **Title:** Holographic Breakthrough (text key `STH_holo.11.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_hologram1` ([image](https://www.stnewhorizons.org/pictures/hologram1.webp))
- **Source file:** `STH_holo_events.txt`

## Description

The Long-Term Medical Holographic Program was commissioned to complement our existing organic doctors and whilst they lack the charm and bedside manner of their organic counterparts the knowledge they contain cannot be rivalled. The breakthroughs from this technology has allowed us to unlock a new a tradition and continue the development of our holographic program.

## Trigger Conditions

The event can only fire if:

- Uses Holographic Technology: **yes**
- Has Active Tradition: Tr Holographic Adopt OR Has adopted tradition **Tr Holographic Adopt**
- Last Increased Tech: Long-Term Medical Holographic Program

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `sth_understood`

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_tech_increased`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
