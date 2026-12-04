# Debris found

- **Type:** Event
- **ID:** `STH_gomtuu.3`
- **Listed in:** [Events > STH_gomtuu](https://www.stnewhorizons.org/ai/events/groups/sth-gomtuu.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_gomtuu&selectedEvent=STH_gomtuu.3](https://www.stnewhorizons.org/events.html?namespace=STH_gomtuu&selectedEvent=STH_gomtuu.3)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_gomtuu` (faction: generic, category: misc, 34 events)
- **Title:** Debris found (text key `STH_gomtuu.3.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_space_debris` ([image](https://www.stnewhorizons.org/pictures/space_debris.webp))
- **Source file:** `STH_gomtuu_events.txt`

## Description

'Sir! We have found the debris of a ship, it does not appear large enough to belong to the Tin Man, but we cannot be sure.' reports an officer.

Further investigation would be required in order to understand what has happened here. We should scan the debris for more information.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Target "sth gomtuu planet3 flag 1":**
  - **Create Ambient Object:**
    - Type: Derelict Ship
    - Location: Event Target:Sth Gomtuu Planet3 Flag 1
  - **Last Created Ambient Object:**
    - Set Ambient Object Flag: Sth GomtuuDerelictLocation
    - Remember this globally as target *"sth_gomtuuDerelictLocation"*

## Options (2)

1. Start the investigation.
2. This is a waste of time.

## Option 1 of 2: Start the investigation.

Button text key: `STH_gomtuu.3.a`

### Effects

- **Enable special project:**
  - Name: No sign of Gomtuu
  - Location: Event Target:Sth GomtuuDerelictLocation
- **The owner:**
  - Gain Minerals +200, Alloys +200

## Option 2 of 2: This is a waste of time.

Button text key: `STH_gomtuu.3.b`

### Effects

- Set country flag *"sth_gomtuu_complete"*

### Flags set

`sth_gomtuu_complete`

## Flags set by this event

`sth_gomtuu_complete`, `sth_gomtuuDerelictLocation`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
