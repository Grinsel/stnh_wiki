# Silver liquid found

- **Type:** Event
- **ID:** `STH_silver_blood_event.1`
- **Listed in:** [Events > STH_silver_blood_event](https://www.stnewhorizons.org/ai/events/groups/sth-silver-blood-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_silver_blood_event&selectedEvent=STH_silver_blood_event.1](https://www.stnewhorizons.org/events.html?namespace=STH_silver_blood_event&selectedEvent=STH_silver_blood_event.1)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_silver_blood_event` (faction: generic, category: anomaly, 1 events)
- **Title:** Silver liquid found (text key `STH_silver_blood_event.1.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `sth_GFX_evt_silver_blood` ([image](https://www.stnewhorizons.org/pictures/silver_blood.webp))
- **Source file:** `STH_anomaly_SilverBlood.txt`

## Description

After making the difficult landing to the planet's surface our landing party has identified the source of the deuterium. It seems to be coming from pools of silver coloured metallic liquid scattered on the planet's surface. As our landing party takes samples of the liquid they notice it trying to mimic the shape of the instruments used in taking the samples as if having some kind of will of its own. This strange liquid might merit further investigation.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Clear Deposits: **yes**

## Options (2)

1. Use the liquid as deuterium.
2. Further investigation is required.

## Option 1 of 2: Use the liquid as deuterium.

Button text key: `STH_silver_blood_event.1.a`

### Effects

- **The source:**
  - Set Deposit: Deuterium Pockets

## Option 2 of 2: Further investigation is required.

Button text key: `STH_silver_blood_event.1.b`

### Effects

- **The source:**
  - Set Deposit: Ancient Ruins

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
