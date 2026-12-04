# Failure

- **Type:** Event
- **ID:** `STH_theSilentEnemy_fail.2`
- **Listed in:** [Events > STH_theSilentEnemy_event](https://www.stnewhorizons.org/ai/events/groups/sth-thesilentenemy-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_theSilentEnemy_event&selectedEvent=STH_theSilentEnemy_fail.2](https://www.stnewhorizons.org/events.html?namespace=STH_theSilentEnemy_event&selectedEvent=STH_theSilentEnemy_fail.2)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_theSilentEnemy_event` (faction: generic, category: anomaly, 17 events)
- **Title:** Failure (text key `DISC_FAILURE`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `sth_GFX_evt_starshipAttacked` ([image](https://www.stnewhorizons.org/pictures/starshipAttacked.webp))
- **Source file:** `STH_anomaly_theSilentEnemy.txt`

## Description

After a day in orbit of \[From.From.GetName\] with no progress in locating the source of the unusual subspace readings, Captain \[Root.GetLeaderName\] prepares to give the order to move on to the \[Root.GetFleetName\]'s next survey target. Moments later the ship's sensors detect a surge in subspace activity followed by the appearance of an alien ship off the port bow.

The alien vessel begins firing at the \[Root.GetFleetName\] and with it's shields down it it's soon crippled.

Engineering report a warp core breach in progress and Captain \[Root.GetLeaderName\] orders the immediate abandoning of ship. As escape pods begin to launch a round of weapons fire from the enemy ship cuts through the \[Root.GetFleetName\], and in a bright flash the ship is annihilated killing all hands.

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
