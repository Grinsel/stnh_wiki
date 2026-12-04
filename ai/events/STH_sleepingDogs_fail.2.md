# Sleeping Dogs

- **Type:** Event
- **ID:** `STH_sleepingDogs_fail.2`
- **Listed in:** [Events > STH_sleepingDogs_fail](https://www.stnewhorizons.org/ai/events/groups/sth-sleepingdogs-fail.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_sleepingDogs_fail&selectedEvent=STH_sleepingDogs_fail.2](https://www.stnewhorizons.org/events.html?namespace=STH_sleepingDogs_fail&selectedEvent=STH_sleepingDogs_fail.2)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_sleepingDogs_fail` (faction: generic, category: anomaly, 2 events)
- **Title:** Sleeping Dogs (text key `STH_sleepingDogs_fail.2.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `GFX_evt_small_space_battle` ([image](https://www.stnewhorizons.org/pictures/small_space_battle.webp))
- **Source file:** `STH_anomaly_sleepingDogs_failures.txt`

## Description

After launching a shuttle to investigate, Captain \[Root.GetLeaderName\] and a small team from the \[Root.GetFleetName\] enter the gas giant's atmosphere. Moments before the shuttle docked with the damaged vessel it raises its Shields and charges weapons. The shuttle is destroyed in the first salvo, leaving the executive officer of the \[Root.GetFleetName\] moments to order the \[Root.GetFleetName\] to retreat. The alien vessel easily pursues and after a short exchange of fire, the \[Root.GetFleetName\] is destroyed with all hands.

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

Button text key: `UNFORTUNATE`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
