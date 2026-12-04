# Pirate base raided

- **Type:** Event
- **ID:** `STH_militaryship.177`
- **Listed in:** [Events > STH_militaryship](https://www.stnewhorizons.org/ai/events/groups/sth-militaryship.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_militaryship&selectedEvent=STH_militaryship.177](https://www.stnewhorizons.org/events.html?namespace=STH_militaryship&selectedEvent=STH_militaryship.177)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_militaryship` (faction: generic, category: misc, 92 events)
- **Title:** Pirate base raided (text key `STH_militaryship.177.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_doomsday_remnant` ([image](https://www.stnewhorizons.org/pictures/doomsdayRemnant.webp))
- **Source file:** `STH_military_ship_events.txt`

## Description

Our troops have successfully raised the pirate base, recovering the stolen good from the attack on our ships as well as a number of other raids they appear to have completed over the last few months. The remaining pirates were rounded up and have been taken our to our penal facilities where justice can be served.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Controlled Planet:**
  - **Where:**
    - Has Carrier Flag: Pirate Hideout 1
  - Remove planet flag *"pirate_hideout_1"*

## Options (1)

1. Good News.

## Option 1 of 1: Good News.

Button text key: `sth_good_news`

### Effects

- **Pick a random country:**
  - **Where:**
    - Country flag *"militaryMission_pirate_country"* is set
  - Destroy country: yes

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
