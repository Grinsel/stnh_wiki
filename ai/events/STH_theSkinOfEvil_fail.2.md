# Skin of Evil

- **Type:** Event
- **ID:** `STH_theSkinOfEvil_fail.2`
- **Listed in:** [Events > STH_theSkinOfEvil_fail](https://www.stnewhorizons.org/ai/events/groups/sth-theskinofevil-fail.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_theSkinOfEvil_fail&selectedEvent=STH_theSkinOfEvil_fail.2](https://www.stnewhorizons.org/events.html?namespace=STH_theSkinOfEvil_fail&selectedEvent=STH_theSkinOfEvil_fail.2)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_theSkinOfEvil_fail` (faction: generic, category: anomaly, 13 events)
- **Title:** Skin of Evil (text key `STH_theSkinOfEvil_fail.2.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `sth_GFX_evt_theSkinOfEvil2` ([image](https://www.stnewhorizons.org/pictures/theSkinOfEvil2.webp))
- **Source file:** `STH_anomaly_theSkinOfEvil.txt`

## Description

Captain \[Root.GetLeaderName\] orders the \[Root.GetFleetName\] to lower altitude to a synchronous orbit over the shuttlecraft crash site, when a mysterious energy field engulfs the vessel. The ship's engines are disabled as the vessel is dragged down to the surface, itself crashing near the shuttlecraft it hoped to retrieve.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Kill leader:**
  - Class: Scientist
  - Show Notification: **no**
- **The fleet:**
  - Destroy Fleet: This

## Options (1)

1. Unfortunate.

## Option 1 of 1: Unfortunate.

Button text key: `STH_theSkinOfEvil_fail.2.a`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
