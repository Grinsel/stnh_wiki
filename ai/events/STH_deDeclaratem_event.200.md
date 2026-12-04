# De Declaratem

- **Type:** Event
- **ID:** `STH_deDeclaratem_event.200`
- **Listed in:** [Events > STH_deDeclaratem_event](https://www.stnewhorizons.org/ai/events/groups/sth-dedeclaratem-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_deDeclaratem_event&selectedEvent=STH_deDeclaratem_event.200](https://www.stnewhorizons.org/events.html?namespace=STH_deDeclaratem_event&selectedEvent=STH_deDeclaratem_event.200)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_deDeclaratem_event` (faction: generic, category: anomaly, 15 events)
- **Title:** De Declaratem (text key `STH_deDeclaratem_event.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `sth_GFX_evt_deDeclaratem1` ([image](https://www.stnewhorizons.org/pictures/deDeclaratem1.webp))
- **Source file:** `STH_anomaly_deDeclaratem.txt`

## Description

The \[Root.GetFleetName\] has successfully generated a static warp bubble around the ship trapped within \[deDeclaratemBlackHole.GetName\]'s event horizon.

The \[Root.GetFleetName\] rocks as the main deflector struggles to maintain the field, but after several minutes the other vessel is free.

Despite best efforts however, the \[Root.GetFleetName\]'s antimatter containment fields sustain heavy damage and are breached. Both vessels are annihilated.

## Options (1)

1. This is a disaster!

## Option 1 of 1: This is a disaster!

Button text key: `STH_deDeclaratem_event.200.a`

### Effects

- **The fleet:**
  - **Create Ambient Object:**
    - Type: Explosion Particle Object
    - Location: This
    - +10 Duration
    - Use 3d Location: **yes**
    - **Entity Offset:**
      - `min = 0`
      - `max = 0`
    - **Entity Offset Angle:**
      - `min = 0`
      - `max = 0`
    - **Entity Offset Height:**
      - `min = 0`
      - `max = 0`
    - Entity Scale To Size: **yes**
    - +100 Scale
  - Destroy Fleet: This

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
