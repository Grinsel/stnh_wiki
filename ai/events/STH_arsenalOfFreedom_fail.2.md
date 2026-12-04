# Failure

- **Type:** Event
- **ID:** `STH_arsenalOfFreedom_fail.2`
- **Listed in:** [Events > STH_arsenalOfFreedom_event](https://www.stnewhorizons.org/ai/events/groups/sth-arsenaloffreedom-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_arsenalOfFreedom_event&selectedEvent=STH_arsenalOfFreedom_fail.2](https://www.stnewhorizons.org/events.html?namespace=STH_arsenalOfFreedom_event&selectedEvent=STH_arsenalOfFreedom_fail.2)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_arsenalOfFreedom_event` (faction: generic, category: anomaly, 10 events)
- **Title:** Failure (text key `DISC_FAILURE`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `sth_GFX_evt_starshipExplosion` ([image](https://www.stnewhorizons.org/pictures/starshipExplosion.webp))
- **Source file:** `STH_anomaly_arsenalOfFreedom.txt`

## Description

Captain \[Root.GetLeaderName\] opens a channel to the source of the transmission on the surface and is greeted by an automated holographic communication system. It makes several enquiries about the \[Root.GetFleetName\]'s intention to purchase but otherwise reveals little before closing the channel.

Captain \[Root.GetLeaderName\] prepares to lead an away team of the senior staff to the planet, but is interrupted by the sudden appearance of an orbital weapons platform. Fearing for the safety of the ship, Captain \[Root.GetLeaderName\] orders the ship to leave orbit.

As the ship does so, the ancient weapons platform appears to suffer a mechanical failure and is vaporised. Somehow the energy from the blast is channeled back to the platform's power transfer beam to the planet, destroying the area near the original transmission site and eliminating any chance of ever uncovering the mystery of the signal.

The \[Root.GetFleetName\] is caught in the blast from the weapons platform and is destroyed, killing all hands.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Kill leader:**
  - Show Notification: **yes**
- **The fleet:**
  - Destroy Fleet: This

## Options (1)

1. Unfortunate.

## Option 1 of 1: Unfortunate.

Button text key: `UNFORTUNATE`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
