# Wild Mugato!

- **Type:** Event
- **ID:** `STH_galactic_features.3100`
- **Listed in:** [Events > STH_galactic_features](https://www.stnewhorizons.org/ai/events/groups/sth-galactic-features.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.3100](https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.3100)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_galactic_features` (faction: generic, category: misc, 128 events)
- **Title:** Wild Mugato! (text key `STH_galactic_features.3100.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_mugato` ([image](https://www.stnewhorizons.org/pictures/mugato.webp))
- **Source file:** `STH_galactic_features_events.txt`

## Description

One of our research teams on the planet \[mugato_world_planet.GetName\] has failed to check in, they were investigating deep within the jungles of that planet. There last report indicated there were wild Mugato loose within the jungles. The planetary authorities are calling in \[Root.GetName\] to assist and deal with the situation.

## Trigger Conditions

The event can only fire if:

- Is player-controlled
- Is not an Assimilator
- Is Undine Empire: **no**
- Is Robot Empire: **no**
- Are Story Events Allowed: **yes**
- **Any one of:**
  - **All of:**
    - Is Tng Era: **no**
    - Years passed: more than 220
  - **All of:**
    - Is Tng Era: **yes**
    - Years passed: more than 45
- **For any owned planet where:**
  - **Any one of:**
    - Is not the capital
    - Has deposit **Herding Grounds**
    - Has deposit **Isolated Valley**
    - Has deposit **Dangerous Wildlife**
    - Has deposit **Dense Jungle**
    - Has deposit **Savage Wildlands**
    - Has active modifier **Class M (Subtropical)**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned planet:**
  - **Where:**
    - **Any one of:**
      - Is not the capital
      - Has deposit **Mugato**
      - Has deposit **Herding Grounds**
      - Has deposit **Isolated Valley**
      - Has deposit **Dangerous Wildlife**
      - Has deposit **Dense Jungle**
      - Has deposit **Savage Wildlands**
      - Has active modifier **Class M (Subtropical)**
  - **The planet:**
    - Set Carrier Flag: Mugato World Planet
  - Remember this as target *"mugato_world_planet"*

## Options (3)

1. Send a Science Team.
2. Send in an Admiral.
3. Tell them to handle it themselves.

## Option 1 of 3: Send a Science Team.

Button text key: `STH_galactic_features.3100.a`

### Shows if

The option is only shown if:

- **The owner:**
  - **Resource Stockpile Compare:**
    - Resource: Influence
    - Value: at least 150

### Effects

- Large Fixed Influence Cost: **yes**
- **Enable special project:**
  - Name: Mugato, Gumatu
  - Location: Event Target:Mugato World Planet

## Option 2 of 3: Send in an Admiral.

Button text key: `STH_galactic_features.3100.b`

### Shows if

The option is only shown if:

- **The owner:**
  - **Resource Stockpile Compare:**
    - Resource: Influence
    - Value: at least 150

### Effects

- Large Fixed Influence Cost: **yes**
- **Enable special project:**
  - Name: Mugato, Gumatu
  - Location: Event Target:Mugato World Planet

## Option 3 of 3: Tell them to handle it themselves.

Button text key: `STH_galactic_features.3100.c`

### Effects

- **Pick a random owned planet:**
  - **Where:**
    - **The planet:**
      - Has Carrier Flag: Mugato World Planet
  - Add deposit: **Mugato**
  - Apply modifier **"Wild Mugato"** for 2000 days

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
