# Beneath the Battlefield

- **Type:** Event
- **ID:** `anomaly.4155`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.4155](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.4155)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** Beneath the Battlefield (text key `anomaly.4155.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `from`
- **Picture:** `GFX_evt_alien_ruins` ([image](https://www.stnewhorizons.org/pictures/alien_ruins.webp))
- **Source file:** `anomaly_events_5.txt`

## Description

\[From.GetName\] used to hold an advanced civilization. It is now dead silent. Alien beasts roam old battlefields that stretch across the surface.

In a rocky region there seems to lie a hidden vault beneath the mountains. If we could get rid of the beasts roaming the landscape we could investigate it.

## Options (2)

1. Let's try and get to it!
2. Leave the vault, and its wandering spirits be.

## Option 1 of 2: Let's try and get to it!

Button text key: `anomaly.4155.a`

### Effects

- **The source:**
  - **Enable special project:**
    - Name: Underground Vault
    - Owner: Root
    - Location: This
  - ***Behind the scenes:***
    - Set Carrier Flag: Cryo Pod Planet

## Option 2 of 2: Leave the vault, and its wandering spirits be.

Button text key: `anomaly.4155.b`

### Shows if

The option is only shown if:

- **The owner:**
  - Has **Fanatic Spiritualist** ethic
  - Has **Spiritualist** ethic

### Effects

- **The owner:**
  - **Gain monthly resources (scaled):**
    - Resource: Influence
    - `value = 18`
    - `min = 125`
    - `max = 250`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
