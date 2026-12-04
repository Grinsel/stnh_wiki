# Riots

- **Type:** Event
- **ID:** `STH_holo.53`
- **Listed in:** [Events > STH_holo](https://www.stnewhorizons.org/ai/events/groups/sth-holo.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_holo&selectedEvent=STH_holo.53](https://www.stnewhorizons.org/events.html?namespace=STH_holo&selectedEvent=STH_holo.53)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_holo` (faction: generic, category: misc, 19 events)
- **Title:** Riots (text key `STH_holo.53.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_holo_revolution_3` ([image](https://www.stnewhorizons.org/pictures/holo_revolution_3.webp))
- **Source file:** `STH_holo_events.txt`

## Description

\[Root.GetRulerTitle\], we have an incoming priorty one call from \[holo_revolution_planet.GetName\] a low level confrontation between organic workforce and their holographic counter-parts has escalated into a full scale riot ploughing out into the streets.

Local authorities are requesting for further assistance to deal with the situation.

## Trigger Conditions

The event can only fire if:

- **Any one of:**
  - **All of:**
    - Has Tng Era Scenario: **no**
    - Years passed: more than 220
  - **All of:**
    - Has Tng Era Scenario: **yes**
    - Years passed: more than 80
- Has adopted tradition **The Hologram**
- Has adopted tradition **The Artisan**
- Has adopted tradition **The Workforce Program**
- Has adopted tradition **Activate CMH**
- **Any Owned Pop Group:**
  - Species class is **Hologram**
- **None of these:**
  - Country flag *"holo_revolution_4"* is set
  - Country flag *"holo_revolution_cooldown"* is set
- **None of these:**
  - Has ascension perk **Photons be Free**
  - Country flag *"ap_holographical_freedom"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"holo_revolution_cooldown"* (2000 days)
- **Pick a random owned planet:**
  - **Where:**
    - **Any Owned Pop Group:**
      - Species class is **Hologram**
  - Remember this as target *"holo_revolution_planet"*
  - **The planet:**
    - Set planet flag *"holo_revolution_planet"* (3 days)

## Options (2)

1. Tell the army to handle with full force.
2. Attempt to defuse the situation.

## Option 1 of 2: Tell the army to handle with full force.

Button text key: `STH_holo.53.a`

### Effects

- Set country flag *"holo_revolution_4"*
- Set country flag *"holo_revolution_4_force"*
- **Enable special project:**
  - Name: End the Holographic Riots
  - Location: Event Target:Holo Revolution Planet
- **Pick a random owned planet:**
  - **Where:**
    - **The planet:**
      - Has Carrier Flag: Holo Revolution Planet
  - **The planet:**
    - Set Carrier Flag: Holo Rev Planet Temp
  - +10 Add Planet Devastation
  - Apply modifier **"Holo Riot"**

### Flags set

`holo_revolution_4`, `holo_revolution_4_force`

## Option 2 of 2: Attempt to defuse the situation.

Button text key: `STH_holo.53.b`

### Effects

- Set country flag *"holo_revolution_4"*
- Set country flag *"holo_revolution_4_peace"*
- **Enable special project:**
  - Name: End the Holographic Riots
  - Location: Event Target:Holo Revolution Planet
- **Pick a random owned planet:**
  - **Where:**
    - **The planet:**
      - Has Carrier Flag: Holo Revolution Planet
  - **The planet:**
    - Set Carrier Flag: Holo Rev Planet Temp
  - +10 Add Planet Devastation
  - Apply modifier **"Holo Riot"**

### Flags set

`holo_revolution_4`, `holo_revolution_4_peace`

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_five_year_pulse_country`

## Flags set by this event

`holo_revolution_4`, `holo_revolution_4_force`, `holo_revolution_4_peace`, `holo_revolution_cooldown`, `holo_revolution_planet`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
