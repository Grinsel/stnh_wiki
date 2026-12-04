# The \[From.From.GetName\] Incident

- **Type:** Event
- **ID:** `STH_theTerratinIncident_fail.2`
- **Listed in:** [Events > STH_theTerratinIncident_event](https://www.stnewhorizons.org/ai/events/groups/sth-theterratinincident-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_theTerratinIncident_event&selectedEvent=STH_theTerratinIncident_fail.2](https://www.stnewhorizons.org/events.html?namespace=STH_theTerratinIncident_event&selectedEvent=STH_theTerratinIncident_fail.2)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_theTerratinIncident_event` (faction: generic, category: anomaly, 16 events)
- **Title:** The \[From.From.GetName\] Incident (text key `STH_theTerratinIncident_fail.2.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `sth_GFX_evt_starshipExplosion` ([image](https://www.stnewhorizons.org/pictures/starshipExplosion.webp))
- **Source file:** `STH_anomaly_theTerratinIncident.txt`

## Description

Captain \[Root.GetLeaderName\] orders the \[Root.GetFleetName\] closer to \[From.From.GetName\] in order to boost reception of the signal from the surface. After several minutes the communications officer is able to clean the signal to the point that it is recognised as Interstat Code, a protocol that has not been used since the dawn of warp travel. The message is a single repeated word: '\[From.From.GetName\]'.

The source of the signal does not return the ship's hails directly, however a brilliant white light appears to pass through apparently in response.

Almost immediately the crew begin to notice the ship growing around them, until instrument checks confirm it is they instead who have begun to shrink. The science officer surmises that at the current rate of shrinkage the ship will be inoperable within a day.

The \[Root.GetFleetName\] breaks orbit and prepares to enter warp. Still shrinking, Captain \[Root.GetLeaderName\] surmises that withdrawing from the system will halt or reverse the process, giving the scientists at home time to research the matter more thoroughly. As the warp coils begin to power up the chief Engineer notices a slight phase imbalance in the plasma flow regulators, but dismisses it. As the ship breaks the warp barrier the phase imbalance escalates, ripping a hole in the starboard warp coil. The ship is torn apart, killing all hands.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Kill leader:**
  - Show Notification: **no**
- **The fleet:**
  - Destroy Fleet: This

## Options (1)

1. Unfortunate.

## Option 1 of 1: Unfortunate.

Button text key: `UNFORTUNATE`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
