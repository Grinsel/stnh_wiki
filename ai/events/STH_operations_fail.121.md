# Security Leak Identified

- **Type:** Event
- **ID:** `STH_operations_fail.121`
- **Listed in:** [Events > STH_operations_fail](https://www.stnewhorizons.org/ai/events/groups/sth-operations-fail.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_operations_fail&selectedEvent=STH_operations_fail.121](https://www.stnewhorizons.org/events.html?namespace=STH_operations_fail&selectedEvent=STH_operations_fail.121)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_operations_fail` (faction: generic, category: misc, 7 events)
- **Title:** Security Leak Identified (text key `STH_operations_fail.121.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_romulanCommittee` ([image](https://www.stnewhorizons.org/pictures/romulanCommittee.webp))
- **Source file:** `STH_operation_fail_events.txt`

## Description

Our operatives have discovered a significant security leak during a routine inspection of one of our encrypted networks. Our agents have drawn up plans to close this particular security gap; however, our Spymaster has also suggested using the leak to draw in unsuspecting foreign agents.

## Trigger Conditions

The event can only fire if:

- The source exists

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Set Espionage Operation Progress Locked: **yes**
- Set country flag *"recent_op_counter_spy_security"* (600 days)

## Options (2)

1. Lay the trap.
2. Close the breach.

## Option 1 of 2: Lay the trap.

Button text key: `STH_operations_fail.121.a`

### Effects

- Apply modifier **"Security Leak"** for 280 days
- **The source:**
  - Apply modifier **"Baited Security Leak"** for 280 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 2`

## Option 2 of 2: Close the breach.

Button text key: `STH_operations_fail.121.b`

### Effects

- **The source:**
  - Apply modifier **"Fixed Security Leak"** for 280 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 4`

## After Effects

Executed after the player has picked an option (whichever it is):

- **The source:**
  - Set Espionage Operation Progress Locked: **no**

## Flags set by this event

`recent_op_counter_spy_security`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
