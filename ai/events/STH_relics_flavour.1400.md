# Echo Papa Drones

- **Type:** Event
- **ID:** `STH_relics_flavour.1400`
- **Listed in:** [Events > STH_relics_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-relics-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_relics_flavour&selectedEvent=STH_relics_flavour.1400](https://www.stnewhorizons.org/events.html?namespace=STH_relics_flavour&selectedEvent=STH_relics_flavour.1400)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_relics_flavour` (faction: generic, category: misc, 98 events)
- **Title:** Echo Papa Drones (text key `STH_relics_flavour.1400.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_arsenalOfFreedom3` ([image](https://www.stnewhorizons.org/pictures/arsenalOfFreedom3.webp))
- **Source file:** `STH_relics_flavour.txt`

## Description

Reactivating the Echo Papa drone causes it to hover menacingly, and thrum with power. A signal is detected emanating from the device, and a holographic salesman suddenly appears as a projection from the drone.

From listening to the holo projection, it seems this drone is quite limited in power but can be used temporarily in either a ground or space role. Alternatively, we could purchase the remaining stock of these drones and station them across our worlds, improving the effectiveness of defensive armies.

## Options (3)

1. Supplement our ground forces with this drone.
2. Purchase the entire stock and station them across our worlds.
3. Patrol our territory and defend it against enemies.

## Option 1 of 3: Supplement our ground forces with this drone.

Button text key: `STH_relics_flavour.1400.a`

### Effects

- Apply modifier **"Echo Papa Assault Drone"** for 1800 days

## Option 2 of 3: Purchase the entire stock and station them across our worlds.

Button text key: `STH_relics_flavour.1400.b`

### Requires

The option can only be picked if:

- **Resource Stockpile Compare:**
  - Resource: Latinum
  - Value: more than 999

### Effects

- Huge Fixed Latinum Cost: **yes**
- Apply modifier **"Echo Papa Defences"**
- Remove Relic: Echo Papa Drone

## Option 3 of 3: Patrol our territory and defend it against enemies.

Button text key: `STH_relics_flavour.1400.c`

### Effects

- Apply modifier **"Echo Papa Drones"** for 720 days

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
