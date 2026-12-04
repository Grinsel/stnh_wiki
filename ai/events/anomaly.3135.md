# Stay Calm

- **Type:** Event
- **ID:** `anomaly.3135`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.3135](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.3135)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** Stay Calm (text key `anomaly.3135.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `from`
- **Picture:** `GFX_evt_towel` ([image](https://www.stnewhorizons.org/pictures/towel.webp))
- **Source file:** `anomaly_events_4.txt`

## Description

Returning from the desolate surface of \[From.GetName\], Science Officer \[Root.GetLeaderName\] brings with them a sheet of woven plant fiber. Its exact origin and purpose is unknown, but it has proven quite absorbent in tests. While useless to the sciences, \[Root.GetLeaderName\] has taken a shine to the thing and now carries it with them wherever they go.

"Officer \[Root.GetLeaderName\] is a real hoopy frood," the crew whisper.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - Set country flag *"toweled"*

## Options (1)

1. What does that even mean?

## Option 1 of 1: What does that even mean?

Button text key: `anomaly.3135.a`

**Tooltip:** *\[Root.GetLeaderName\] gains a towel.* (key `anomaly.3135.a.tooltip`)

### Effects

- ***Behind the scenes:***
  - **The leader:**
    - Gain trait: **Towel-bearer**

## Flags set by this event

`toweled`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
