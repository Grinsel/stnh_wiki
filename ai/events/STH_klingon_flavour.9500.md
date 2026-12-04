# Honour Demands an Answer

- **Type:** Event
- **ID:** `STH_klingon_flavour.9500`
- **Listed in:** [Events > STH_klingon_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_flavour&selectedEvent=STH_klingon_flavour.9500](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_flavour&selectedEvent=STH_klingon_flavour.9500)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_klingon_flavour` (faction: klingon, category: misc, 17 events)
- **Title:** Honour Demands an Answer (text key `STH_klingon_flavour.9500.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Location scope:** `root.capital_scope`
- **Picture:** `klingon_room` ([image](https://www.stnewhorizons.org/pictures/klingon_room.webp))
- **Source file:** `STH_klingon_flavour_events.txt`

## Description

The High Council has heard of the reverses against \[From.GetName\]. The Houses do not fear a difficult campaign, but they expect the Empire to restore its honour through decisive action or secure terms worthy of warriors.

## Trigger Conditions

The event can only fire if:

- Country flag *"klingon_empire"* is set OR Country type is **Great House**

## Options (2)

1. The Houses will answer this challenge.
2. Seek terms that preserve our honour.

## Option 1 of 2: The Houses will answer this challenge.

Button text key: `STH_klingon_flavour.9500.a`

### Effects

- Apply modifier **"Honour Unbowed"** for 720 days
- **Random Situation:**
  - **Where:**
    - Is Situation Type: War at a Crossroads
  - -8 Add Situation Progress

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 65`

## Option 2 of 2: Seek terms that preserve our honour.

Button text key: `STH_klingon_flavour.9500.b`

### Effects

- Apply modifier **"Neutral Mediation"** for 720 days
- **Random Situation:**
  - **Where:**
    - Is Situation Type: War at a Crossroads
  - -18 Add Situation Progress

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 35`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
