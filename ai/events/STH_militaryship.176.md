# Pirate den found

- **Type:** Event
- **ID:** `STH_militaryship.176`
- **Listed in:** [Events > STH_militaryship](https://www.stnewhorizons.org/ai/events/groups/sth-militaryship.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_militaryship&selectedEvent=STH_militaryship.176](https://www.stnewhorizons.org/events.html?namespace=STH_militaryship&selectedEvent=STH_militaryship.176)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_militaryship` (faction: generic, category: misc, 92 events)
- **Title:** Pirate den found (text key `STH_militaryship.176.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_doomsday_remnant` ([image](https://www.stnewhorizons.org/pictures/doomsdayRemnant.webp))
- **Source file:** `STH_military_ship_events.txt`

## Description

We have tracked down the location of the pirate base of operations to an abandoned mining outpost on an asteroid within our borders. It is clear the pirates were not expecting our arrival as they have not fled. This leaves us with two opportunities to eradicate these pests. Our first officer recommends a clean strike from orbit to blow the pirates away, but this would result in their deaths and the loss of most of their stolen treasures. Our security officer recommends calling in a military transport and one of our generals to lead a ground assault allowing us to capture prisoners and recover more goods.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Controlled Planet:**
  - **Where:**
    - Has Carrier Flag: Pirate Hideout 1
  - Remove planet flag *"pirate_hideout_1"*

## Options (3)

1. Send in the troops.
2. Strike from orbit.
3. Annihilate them and show the power of \[Root.GetName\].

## Option 1 of 3: Send in the troops.

Button text key: `STH_militaryship.176.a`

### Effects

- **Enable special project:**
  - Name: Raid Pirate stronghold
  - Location: Event Target:Pirate Hideout 1
  - Owner: Root

## Option 2 of 3: Strike from orbit.

Button text key: `STH_militaryship.176.b`

### Shows if

The option is only shown if:

- **None of these:**
  - Has **Fanatic Militarist** ethic
  - Has **Militarist** ethic

### Effects

- Small Fixed Influence Cost: **yes**
- **Pick a random country:**
  - **Where:**
    - Country flag *"militaryMission_pirate_country"* is set
  - Destroy country: yes

## Option 3 of 3: Annihilate them and show the power of \[Root.GetName\].

Button text key: `STH_militaryship.176.c`

### Shows if

The option is only shown if:

- Has **Fanatic Militarist** ethic
- Has **Militarist** ethic

### Effects

- Massive Fixed Influence Reward: **yes**
- **Pick a random country:**
  - **Where:**
    - Country flag *"militaryMission_pirate_country"* is set
  - Destroy country: yes

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
