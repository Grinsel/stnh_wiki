# Warning Received

- **Type:** Event
- **ID:** `STH_situation.40`
- **Listed in:** [Events > STH_situation](https://www.stnewhorizons.org/ai/events/groups/sth-situation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_situation&selectedEvent=STH_situation.40](https://www.stnewhorizons.org/events.html?namespace=STH_situation&selectedEvent=STH_situation.40)

## Properties

- **Event type:** Situation (`situation_event`)
- **Namespace:** `STH_situation` (faction: generic, category: misc, 34 events)
- **Title:** Warning Received (text key `STH_situation.40.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `earth_room` ([image](https://www.stnewhorizons.org/pictures/earth_room.webp))
- **Source file:** `STH_situation_events.txt`

## Description

Greetings, I bring you a warning from those in the \[insult_target_country.GetName\], we see your expansion bringing you closer to the borders of the mighty Dominion. We wish to offer a warning from an empire that has known the wrath of the mighty Founders, do not cross them.. not don't challenge them, submit and their fury will not wash up against your worlds.

Please listen to our warning!

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - **Pick a random country:**
    - **Where:**
      - Is Dominion Member: **yes**
    - Remember this as target *"insult_target_country"*
    - **Pick a random owned leader:**
      - **Where:**
        - Is not the ruler
      - Remember this as target *"insult_leader"*

## Options (2)

1. Listen to the warning.
2. We will not be threatened.

## Option 1 of 2: Listen to the warning.

Button text key: `STH_situation.40.a`

### Effects

- +5 Add Situation Progress
- Set Situation Approach: Limit Travel to the Gamma Quadrant.
- **The owner:**
  - **Target "insult target country":**
    - Apply opinion modifier *"opinion_small_boost"* towards Target "united federation of planets"

## Option 2 of 2: We will not be threatened.

Button text key: `STH_situation.40.b`

### Effects

- -5 Add Situation Progress
- **The owner:**
  - **Target "insult target country":**
    - Apply opinion modifier *"opinion_faction_insult"* towards Target "united federation of planets"

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
