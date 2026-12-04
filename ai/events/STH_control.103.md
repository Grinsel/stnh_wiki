# AI Crisis Over...

- **Type:** Event
- **ID:** `STH_control.103`
- **Listed in:** [Events > STH_control](https://www.stnewhorizons.org/ai/events/groups/sth-control.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_control&selectedEvent=STH_control.103](https://www.stnewhorizons.org/events.html?namespace=STH_control&selectedEvent=STH_control.103)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_control` (faction: generic, category: misc, 22 events)
- **Title:** AI Crisis Over... (text key `STH_control.103.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_cybernetics` ([image](https://www.stnewhorizons.org/pictures/cybernetics.webp))
- **Source file:** `STH_control_ai_events.txt`

## Description

The AI crisis is over and 'Control' has been defeated, who knows what its plan would have been, but its hostility towards organics was clear. This should be a lesson on tampering with the unknown and the dangers of artificial intelligence.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set global flag *"ai_crisis_complete"*
- **Pick a random owned leader:**
  - **LIMIT:**
    - Has trait **AI Imposter**
  - **Kill leader:**
    - Show Notification: **yes**

## Options (1)

1. Disastor averted.

## Option 1 of 1: Disastor averted.

Button text key: `STH_control.103.a`

### Effects

- **The owner:**
  - Small Fixed Influence Cost: **yes**

## Flags set by this event

`ai_crisis_complete`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
