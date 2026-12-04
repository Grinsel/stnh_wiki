# Open Hailing Frequencies

- **Type:** Event
- **ID:** `STH_war_diplomacy.10`
- **Listed in:** [Events > STH_war_diplomacy](https://www.stnewhorizons.org/ai/events/groups/sth-war-diplomacy.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_war_diplomacy&selectedEvent=STH_war_diplomacy.10](https://www.stnewhorizons.org/events.html?namespace=STH_war_diplomacy&selectedEvent=STH_war_diplomacy.10)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_war_diplomacy` (faction: generic, category: diplomacy, 4 events)
- **Title:** Open Hailing Frequencies (text key `STH_war_diplomacy.10.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Location scope:** `root.capital_scope`
- **Picture:** `earth_room` ([image](https://www.stnewhorizons.org/pictures/earth_room.webp))
- **Source file:** `STH_war_diplomacy_events.txt`

## Description

Loss reports from the front are no longer abstract figures. Representatives from \[From.GetName\] have signalled that relief convoys and medical transports could be protected without prejudicing either side's war aims.

## Options (2)

1. Authorize a humanitarian corridor.
2. The operation must continue.

## Option 1 of 2: Authorize a humanitarian corridor.

Button text key: `STH_war_diplomacy.10.a`

### Effects

- Apply modifier **"Humanitarian Corridor"** for 720 days
- **Random Situation:**
  - **Where:**
    - Is Situation Type: War at a Crossroads
  - -12 Add Situation Progress
- **The source:**
  - **Random Situation:**
    - **Where:**
      - Is Situation Type: War at a Crossroads
    - -6 Add Situation Progress

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 75`

## Option 2 of 2: The operation must continue.

Button text key: `STH_war_diplomacy.10.b`

### Effects

- Apply modifier **"Hardline War Posture"** for 720 days
- **Random Situation:**
  - **Where:**
    - Is Situation Type: War at a Crossroads
  - +8 Add Situation Progress

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 25`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
