# The right to choose

- **Type:** Event
- **ID:** `STH_holo.52`
- **Listed in:** [Events > STH_holo](https://www.stnewhorizons.org/ai/events/groups/sth-holo.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_holo&selectedEvent=STH_holo.52](https://www.stnewhorizons.org/events.html?namespace=STH_holo&selectedEvent=STH_holo.52)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_holo` (faction: generic, category: misc, 19 events)
- **Title:** The right to choose (text key `STH_holo.52.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_holo_revolution_2` ([image](https://www.stnewhorizons.org/pictures/holo_revolution_2.webp))
- **Source file:** `STH_holo_events.txt`

## Description

Reports in from the surface of \[holo_revolution_planet.GetName\] include a worrying report from the mining sector, a confrontation between a forman and one of the mining holos stationed at a bus mining complex has reached our ears. Reports are that the holo refused to accept a dangerous task, citing that if it was unsafe for an organic work, why should a holo have to take the risk?

## Trigger Conditions

The event can only fire if:

- **Any one of:**
  - **All of:**
    - Has Tng Era Scenario: **no**
    - Years passed: more than 180
  - **All of:**
    - Has Tng Era Scenario: **yes**
    - Years passed: more than 77
- Has adopted tradition **The Hologram**
- Has adopted tradition **The Artisan**
- Has adopted tradition **The Workforce Program**
- Has adopted tradition **Activate CMH**
- **None of these:**
  - Country flag *"holo_revolution_3"* is set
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

1. Force the holo to comply.
2. Send in an Organic worker.

## Option 1 of 2: Force the holo to comply.

Button text key: `STH_holo.52.a`

### Effects

- Set country flag *"holo_revolution_3"*
- Set country flag *"holo_revolution_3_terminated"*
- **Pick a random owned planet:**
  - **Where:**
    - **The planet:**
      - Has Carrier Flag: Holo Revolution Planet
  - **Random Owned Pop Group:**
    - **Where:**
      - Species class is **Hologram**
    - Kill Single Pop: **yes**
  - **Random Owned Pop Group:**
    - **Where:**
      - Species class is **Hologram**
    - Kill Single Pop: **yes**

### Flags set

`holo_revolution_3`, `holo_revolution_3_terminated`

## Option 2 of 2: Send in an Organic worker.

Button text key: `STH_holo.52.b`

### Requires

The option can only be picked if:

- **Resource Stockpile Compare:**
  - Resource: Influence
  - Value: at least 50

### Effects

- Set country flag *"holo_revolution_3"*
- Set country flag *"holo_revolution_3_spare"*
- Small Fixed Influence Cost: **yes**
- **Pick a random owned planet:**
  - **Where:**
    - **The planet:**
      - Has Carrier Flag: Holo Revolution Planet
  - Apply modifier **"Major Unease over Holograms"** for 360 days

### Flags set

`holo_revolution_3`, `holo_revolution_3_spare`

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_five_year_pulse_country`

## Flags set by this event

`holo_revolution_3`, `holo_revolution_3_spare`, `holo_revolution_3_terminated`, `holo_revolution_cooldown`, `holo_revolution_planet`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
