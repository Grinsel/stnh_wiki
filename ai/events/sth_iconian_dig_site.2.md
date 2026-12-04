# Hidden Entrance

- **Type:** Event
- **ID:** `sth_iconian_dig_site.2`
- **Listed in:** [Events > STH_site_iconia_probe](https://www.stnewhorizons.org/ai/events/groups/sth-site-iconia-probe.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_site_iconia_probe&selectedEvent=sth_iconian_dig_site.2](https://www.stnewhorizons.org/events.html?namespace=STH_site_iconia_probe&selectedEvent=sth_iconian_dig_site.2)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_site_iconia_probe` (faction: generic, category: misc, 52 events)
- **Title:** Hidden Entrance (text key `sth_iconian_dig_site.2.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_undergroundTunnels` ([image](https://www.stnewhorizons.org/pictures/undergroundTunnels.webp))
- **Source file:** `STH_generic_dig_sites.txt`

## Description

The hidden entrance to a large cave system has been uncovered thanks to the alien scanner. \[Leader.GetName\] and their away team are beginning to clear away the rock falls and securing the entranceway deep underground.

The caves themselves appear to be sturdy enough, and upon closer inspection were not naturally formed. The technology to carve the rock so deep and precise shows an advanced level of engineering by the creators.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Set Site Progress Locked: **yes**

## Options (1)

1. Continue Deeper.

## Option 1 of 1: Continue Deeper.

Button text key: `sth_iconian_dig_site.2.a`

### Effects

- **The owner:**
  - Medium Fixed Artifacts Reward: **yes**

## After Effects

Executed after the player has picked an option (whichever it is):

- **The source:**
  - Set Site Progress Locked: **no**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
