# Confronting the Portal

- **Type:** Event
- **ID:** `sth_military_complex_dig_site.3`
- **Listed in:** [Events > STH_site_iconia_probe](https://www.stnewhorizons.org/ai/events/groups/sth-site-iconia-probe.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_site_iconia_probe&selectedEvent=sth_military_complex_dig_site.3](https://www.stnewhorizons.org/events.html?namespace=STH_site_iconia_probe&selectedEvent=sth_military_complex_dig_site.3)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_site_iconia_probe` (faction: generic, category: misc, 52 events)
- **Title:** Confronting the Portal (text key `sth_military_complex_dig_site.3.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_undergroundTunnels` ([image](https://www.stnewhorizons.org/pictures/undergroundTunnels.webp))
- **Source file:** `STH_generic_dig_sites.txt`

## Description

\[Leader.GetName\] and their team have breached the final chamber within the facility on \[From.Planet.GetName\].

As they do so, the air begins to hum and vibrate, and energy pulses through the bodies of the fallen. The once dead casualties begin to breathe once more as a mysterious figure forms out of the air in front of \[Leader.GetName\].

'I am Portal, the guardian of this facility. Your skill and tenacity is unmatched and you have defeated the test put before you. Perhaps there is much to learn from this younger race. Take what you have earnt here today.' the figure speaks, before a power surge erupts throughout the facility.

As the sparks diminish, most of the technology has been destroyed as the away team stands firm - unwounded and unbloodied. \[Leader.GetName\] now has a choice in what to do with the facility.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Set Site Progress Locked: **yes**

## Options (2)

1. Utilise facility as a strategic location.
2. Dismantle the facility.

## Option 1 of 2: Utilise facility as a strategic location.

Button text key: `sth_military_complex_dig_site.3.a`

### Effects

- **The source -> The planet:**
  - Add deposit: **Strategic Location**

## Option 2 of 2: Dismantle the facility.

Button text key: `sth_military_complex_dig_site.3.b`

### Effects

- **The owner:**
  - **Small Scaling Research Reward:**
    - Research Type: Physics Research
- **The owner:**
  - Huge Fixed Artifacts Reward: **yes**

## After Effects

Executed after the player has picked an option (whichever it is):

- **The source:**
  - Set Site Progress Locked: **no**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
