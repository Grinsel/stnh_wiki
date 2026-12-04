# Iconian Gateway

- **Type:** Event
- **ID:** `sth_iconian_dig_site.5`
- **Listed in:** [Events > STH_site_iconia_probe](https://www.stnewhorizons.org/ai/events/groups/sth-site-iconia-probe.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_site_iconia_probe&selectedEvent=sth_iconian_dig_site.5](https://www.stnewhorizons.org/events.html?namespace=STH_site_iconia_probe&selectedEvent=sth_iconian_dig_site.5)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_site_iconia_probe` (faction: generic, category: misc, 52 events)
- **Title:** Iconian Gateway (text key `sth_iconian_dig_site.5.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_iconianGateway` ([image](https://www.stnewhorizons.org/pictures/iconianGateway.webp))
- **Source file:** `STH_generic_dig_sites.txt`

## Description

\[Leader.GetName\] has managed to uncover what is known as an 'Iconian gateway', a large arch like structure capable of transportation across the entire galaxy.

Physically the gateway appears literally as a 'door' through which was the destination. According to the data recovered, the gateway network used to span the galaxy and allowed the Iconians to travel throughout the galaxy without the use of starships and was the primary means through which they controlled their vast empire, earning them a reputation among their primitive subject peoples as 'Demons of Air and Darkness'.

\[Leader.GetName\] reports that further study of the gateway should now be possible and, when we understand the technology better, a site could be constructed on this planet to utilise the gateway itself.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Set Site Progress Locked: **yes**

## Options (1)

1. An excellent find.

## Option 1 of 1: An excellent find.

Button text key: `sth_iconian_dig_site.5.a`

### Effects

- **The owner:**
  - **Large Scaling Research Reward:**
    - Research Type: Physics Research
- **The owner:**
  - Huge Fixed Artifacts Reward: **yes**
- **The source -> The planet:**
  - Add deposit: **Iconian Gateway**

## After Effects

Executed after the player has picked an option (whichever it is):

- **The source:**
  - Set Site Progress Locked: **no**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
