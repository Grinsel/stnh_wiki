# Saving crew successful

- **Type:** Event
- **ID:** `STH_gravity.5`
- **Listed in:** [Events > STH_gravity](https://www.stnewhorizons.org/ai/events/groups/sth-gravity.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_gravity&selectedEvent=STH_gravity.5](https://www.stnewhorizons.org/events.html?namespace=STH_gravity&selectedEvent=STH_gravity.5)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_gravity` (faction: generic, category: anomaly, 6 events)
- **Title:** Saving crew successful (text key `STH_gravity.5.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `sth_GFX_evt_mirrorMirror6` ([image](https://www.stnewhorizons.org/pictures/mirrorMirror6.webp))
- **Source file:** `STH_anomaly_gravity.txt`

## Description

After arriving at the scene and scanning the massive gravity well it is clear that this is a monodirectional phenomenon, meaning that no ship going in can get out. However by sending a reinforced probe inside the well \[Root.GetName\]'s crew are able to first locate the missing leader and most of the crew of our crashed ship alive. And then by using the probe as a signal transmitter slowly beam them out of the gravity well in small groups. The survivors seem to have suffered only minor injuries and some malnourishment while waiting to be rescued.

The rescued leader assumes command of \[Root.GetName\].

## Options (1)

1. They were lucky to have survived this ordeal.

## Option 1 of 1: They were lucky to have survived this ordeal.

Button text key: `STH_gravity.5.a`

### Effects

- **The fleet:**
  - Set Leader: Gravity Anomaly Leader
- **The owner:**
  - **Small Scaling Research Reward:**
    - Research Type: Engineering Research
- **The leader:**
  - +100 Add Experience

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
