# DNA Strands

- **Type:** Event
- **ID:** `STH_minor_anomaly.451`
- **Listed in:** [Events > STH_minor_anomaly](https://www.stnewhorizons.org/ai/events/groups/sth-minor-anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_minor_anomaly&selectedEvent=STH_minor_anomaly.451](https://www.stnewhorizons.org/events.html?namespace=STH_minor_anomaly&selectedEvent=STH_minor_anomaly.451)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_minor_anomaly` (faction: generic, category: anomaly, 43 events)
- **Title:** DNA Strands (text key `STH_minor_anomaly.451.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `sth_GFX_evt_genetics` ([image](https://www.stnewhorizons.org/pictures/genetics.webp))
- **Source file:** `STH_anomaly_minor_events.txt`

## Description

Sensors have located a curious biosignature hidden under the surface on \[From.Planet.GetName\]. The recovered strands bear some resemblance to life found on other worlds in the galaxy, which is statistically improbable, however not impossible.

Further scans detect a small \[Root.GetSpeciesName\] transport drifting nearby, registered to an archeologist.

Upon investigating further, the ships hull has been breached after having been struck by energy weapons and the flash frozen body of the archaeologist drifts nearby. The ship appears to have been ransacked, though one time delayed capsule floats nearby emitting a weak signal.

Upon investigating the capsule, a message from the archaeologist begins to play concerning an embedded genetic pattern that is constant throughout many different species, and they speculate was left by an early race that pre-dates all other known civilizations. Coordinates for the hidden dig site are contained within.

## Trigger Conditions

The event can only fire if:

- **Not:** Global flag *"the_chase_started"* is set

## Options (2)

1. Investigate co-ordinates.
2. This does not interest us.

## Option 1 of 2: Investigate co-ordinates.

Button text key: `STH_minor_anomaly.451.a`

### Effects

- **The source:**
  - Create Archaeological Site: The Chase
- ***Behind the scenes:***
  - Set global flag *"the_chase_started"*

### Flags set

`the_chase_started`

## Option 2 of 2: This does not interest us.

Button text key: `STH_minor_anomaly.451.b`

### Effects

- ***Behind the scenes:***
  - Set global flag *"the_chase_started"*

### Flags set

`the_chase_started`

## Flags set by this event

`the_chase_started`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
