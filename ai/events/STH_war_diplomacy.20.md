# A Matter for the Council

- **Type:** Event
- **ID:** `STH_war_diplomacy.20`
- **Listed in:** [Events > STH_war_diplomacy](https://www.stnewhorizons.org/ai/events/groups/sth-war-diplomacy.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_war_diplomacy&selectedEvent=STH_war_diplomacy.20](https://www.stnewhorizons.org/events.html?namespace=STH_war_diplomacy&selectedEvent=STH_war_diplomacy.20)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_war_diplomacy` (faction: generic, category: diplomacy, 4 events)
- **Title:** A Matter for the Council (text key `STH_war_diplomacy.20.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Location scope:** `root.capital_scope`
- **Picture:** `earth_room` ([image](https://www.stnewhorizons.org/pictures/earth_room.webp))
- **Source file:** `STH_war_diplomacy_events.txt`

## Description

Neutral powers have offered to host discreet talks with \[From.GetName\]. No concession is required, but accepting mediation would demonstrate that we have not abandoned the path to a peaceful settlement.

## Options (2)

1. Accept neutral mediation.
2. We will not negotiate under pressure.

## Option 1 of 2: Accept neutral mediation.

Button text key: `STH_war_diplomacy.20.a`

### Effects

- Apply modifier **"Neutral Mediation"** for 720 days
- **Random Situation:**
  - **Where:**
    - Is Situation Type: War at a Crossroads
  - -15 Add Situation Progress

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 65`

## Option 2 of 2: We will not negotiate under pressure.

Button text key: `STH_war_diplomacy.20.b`

### Effects

- Apply modifier **"Hardline War Posture"** for 720 days
- **Random Situation:**
  - **Where:**
    - Is Situation Type: War at a Crossroads
  - +10 Add Situation Progress

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 35`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
