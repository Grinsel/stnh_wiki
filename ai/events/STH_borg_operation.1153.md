# Report on Lost Colony

- **Type:** Event
- **ID:** `STH_borg_operation.1153`
- **Listed in:** [Events > STH_borg_operation](https://www.stnewhorizons.org/ai/events/groups/sth-borg-operation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg_operation&selectedEvent=STH_borg_operation.1153](https://www.stnewhorizons.org/events.html?namespace=STH_borg_operation&selectedEvent=STH_borg_operation.1153)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_borg_operation` (faction: borg, category: misc, 13 events)
- **Title:** Report on Lost Colony (text key `STH_borg_operation.1153.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_borg_scoop` ([image](https://www.stnewhorizons.org/pictures/borg_scoop.webp))
- **Source file:** `STH_borg_operation_events.txt`

## Description

An analysis of unique magnetic resonance traces left around the site of the colony has confirmed our worst fears: The settlement was destroyed by the Borg. How they managed to extract the entire colony so quickly has not yet been determined, but the outcome speaks for itself. We have clearly caught the Collective's attention.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"discovered_borg_harvest_operation"*
- **Add Intel Report:**
  - Category: Military
  - +2 Level
  - Who: Event Target:BorgCollective
  - `days = 1800`

## Options (1)

1. We must be ready to defend ourselves in the future.

## Option 1 of 1: We must be ready to defend ourselves in the future.

Button text key: `STH_borg_operation.1153.a`

## Flags set by this event

`discovered_borg_harvest_operation`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
