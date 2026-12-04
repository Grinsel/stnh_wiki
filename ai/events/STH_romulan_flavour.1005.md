# Cloak and Dagger

- **Type:** Event
- **ID:** `STH_romulan_flavour.1005`
- **Listed in:** [Events > STH_romulan_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-romulan-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_romulan_flavour&selectedEvent=STH_romulan_flavour.1005](https://www.stnewhorizons.org/events.html?namespace=STH_romulan_flavour&selectedEvent=STH_romulan_flavour.1005)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_romulan_flavour` (faction: romulan, category: misc, 37 events)
- **Title:** Cloak and Dagger (text key `STH_romulan_flavour.1005.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_talShiar` ([image](https://www.stnewhorizons.org/pictures/talShiar.webp))
- **Source file:** `STH_romulan_flavour_events.txt`

## Description

For too long our enemies have been able to cast their eyes over our territory, but that changes today. Our scientists have managed to deploy a vast sensor jamming net over the Romulan Star Empire and now like our cloaked warbirds we will truly be able to operate from the shadows and place the knife in the back of those who oppose us.

## Options (1)

1. (unnamed)

## Option 1 of 1: (unnamed)

### Effects

- Name: Victory to the Empire.
- ***Behind the scenes:***
  - **Every System Within Border:**
    - **Where:**
      - The owner exists
      - **The owner:**
        - Country flag *"romulan_star_empire"* is set
    - Apply modifier **"Romulan System Jamming"** for -1 days

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
