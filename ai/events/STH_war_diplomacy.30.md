# The Cost of Continuing

- **Type:** Event
- **ID:** `STH_war_diplomacy.30`
- **Listed in:** [Events > STH_war_diplomacy](https://www.stnewhorizons.org/ai/events/groups/sth-war-diplomacy.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_war_diplomacy&selectedEvent=STH_war_diplomacy.30](https://www.stnewhorizons.org/events.html?namespace=STH_war_diplomacy&selectedEvent=STH_war_diplomacy.30)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_war_diplomacy` (faction: generic, category: diplomacy, 4 events)
- **Title:** The Cost of Continuing (text key `STH_war_diplomacy.30.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Location scope:** `root.capital_scope`
- **Picture:** `earth_room` ([image](https://www.stnewhorizons.org/pictures/earth_room.webp))
- **Source file:** `STH_war_diplomacy_events.txt`

## Description

The conflict with \[From.GetName\] has imposed a cost that cannot be dismissed by another tactical victory. Admiralty, civil authorities and the public now expect a clear course toward an armistice or a compelling reason to continue.

## Options (2)

1. Prepare terms for an armistice.
2. Maintain the present course.

## Option 1 of 2: Prepare terms for an armistice.

Button text key: `STH_war_diplomacy.30.a`

### Effects

- Apply modifier **"Armistice Pressure"** for 720 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 80`

## Option 2 of 2: Maintain the present course.

Button text key: `STH_war_diplomacy.30.b`

### Effects

- Apply modifier **"Hardline War Posture"** for 720 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 20`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
