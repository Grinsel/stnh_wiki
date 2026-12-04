# Emergency Session of the Federation Council

- **Type:** Event
- **ID:** `STH_federation_flavour.9500`
- **Listed in:** [Events > STH_federation_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-federation-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_flavour&selectedEvent=STH_federation_flavour.9500](https://www.stnewhorizons.org/events.html?namespace=STH_federation_flavour&selectedEvent=STH_federation_flavour.9500)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_federation_flavour` (faction: federation, category: misc, 80 events)
- **Title:** Emergency Session of the Federation Council (text key `STH_federation_flavour.9500.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Location scope:** `root.capital_scope`
- **Picture:** `earth_room` ([image](https://www.stnewhorizons.org/pictures/earth_room.webp))
- **Source file:** `STH_federation_flavour_events.txt`

## Description

Delegates warn that the conflict with \[From.GetName\] is placing member worlds at unacceptable risk. The Council demands that Starfleet either strengthen civilian protection or pursue a credible path toward a negotiated ceasefire.

## Trigger Conditions

The event can only fire if:

- Country flag *"united_federation_of_planets"* is set OR Country flag *"united_federation_of_planets_member"* is set

## Options (3)

1. Prioritize the protection of member worlds.
2. Convene a ceasefire conference.
3. Starfleet retains operational discretion.

## Option 1 of 3: Prioritize the protection of member worlds.

Button text key: `STH_federation_flavour.9500.a`

### Effects

- Apply modifier **"Member-World Protection Protocols"** for 720 days
- **Random Situation:**
  - **Where:**
    - Is Situation Type: War at a Crossroads
  - -12 Add Situation Progress

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 45`

## Option 2 of 3: Convene a ceasefire conference.

Button text key: `STH_federation_flavour.9500.b`

### Effects

- Apply modifier **"Neutral Mediation"** for 720 days
- **Random Situation:**
  - **Where:**
    - Is Situation Type: War at a Crossroads
  - -20 Add Situation Progress

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 45`

## Option 3 of 3: Starfleet retains operational discretion.

Button text key: `STH_federation_flavour.9500.c`

### Effects

- Apply modifier **"Hardline War Posture"** for 720 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 10`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
