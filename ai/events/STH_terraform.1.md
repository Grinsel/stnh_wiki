# Nuclear World Terraforming

- **Type:** Event
- **ID:** `STH_terraform.1`
- **Listed in:** [Events > STH_terraform](https://www.stnewhorizons.org/ai/events/groups/sth-terraform.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_terraform&selectedEvent=STH_terraform.1](https://www.stnewhorizons.org/events.html?namespace=STH_terraform&selectedEvent=STH_terraform.1)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_terraform` (faction: generic, category: misc, 2 events)
- **Title:** Nuclear World Terraforming (text key `STH_terraform.1.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_ww3` ([image](https://www.stnewhorizons.org/pictures/ww3.webp))
- **Source file:** `STH_terraform_events.txt`

## Description

Our scientists have completed their efforts to set up the Terraforming Command on \[This.GetName\] and their conclusion s that there is no remaining life on this planet. Whatever event caused the Nuclear fallout managed to wipe out all life on the planet.

The efforts to bring dead worlds to life can now proceed. With only the decision on what type of planet to create from the ashes of the old.

## Options (2)

1. Hot World.
2. Wet World.

## Option 1 of 2: Hot World.

Button text key: `STH_terraform.1.a`

### Effects

- **Pick a random owned planet:**
  - **Where:**
    - **The planet:**
      - Has Carrier Flag: Terraform Project Complete
  - Apply modifier **"Atmospheric Converter"** for 3600 days
  - **The planet:**
    - Set Carrier Flag: Pc Nuked To Pc Desert
  - **The planet:**
    - Remove planet flag *"terraform_project_complete"*
  - **The planet:**
    - Remove planet flag *"nuked_world_terraform_candidate"*

## Option 2 of 2: Wet World.

Button text key: `STH_terraform.1.b`

### Effects

- **Pick a random owned planet:**
  - **Where:**
    - **The planet:**
      - Has Carrier Flag: Terraform Project Complete
  - Apply modifier **"Atmospheric Converter"** for 3600 days
  - **The planet:**
    - Set Carrier Flag: Pc Nuked To Pc Continental
  - **The planet:**
    - Remove planet flag *"terraform_project_complete"*
  - **The planet:**
    - Remove planet flag *"nuked_world_terraform_candidate"*

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
