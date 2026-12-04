# The white nebula has disappeared

- **Type:** Event
- **ID:** `STH_lonely_among_us.14`
- **Listed in:** [Events > STH_lonely_among_us](https://www.stnewhorizons.org/ai/events/groups/sth-lonely-among-us.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_lonely_among_us&selectedEvent=STH_lonely_among_us.14](https://www.stnewhorizons.org/events.html?namespace=STH_lonely_among_us&selectedEvent=STH_lonely_among_us.14)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_lonely_among_us` (faction: generic, category: anomaly, 15 events)
- **Title:** The white nebula has disappeared (text key `STH_lonely_among_us.14.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_theAndroid1` ([image](https://www.stnewhorizons.org/pictures/theAndroid1.webp))
- **Source file:** `STH_anomaly_lonely_among_us.txt`

## Description

After spending considerable time wandering in the \[lonely_among_us.Solar_System.GetName\] system the strange nebula-like phenomenon seems to have left the system. Our sources in the system state that the nebula seemed to accelerate to warp-like speeds when it exited the system.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Every Ambient Object:**
  - **Where:**
    - Has Ambient Object Flag: Lonely Among Us Nebula
  - Destroy Ambient Object: THIS

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `STH_lonely_among_us.14.a`

### Effects

- Remove global flag *"lonely_among_us"*

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
