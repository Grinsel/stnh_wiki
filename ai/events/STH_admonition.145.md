# Aid rendered to \[romulan_nova_rescue_planet.GetName\]

- **Type:** Event
- **ID:** `STH_admonition.145`
- **Listed in:** [Events > STH_admonition](https://www.stnewhorizons.org/ai/events/groups/sth-admonition.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_admonition&selectedEvent=STH_admonition.145](https://www.stnewhorizons.org/events.html?namespace=STH_admonition&selectedEvent=STH_admonition.145)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_admonition` (faction: generic, category: misc, 98 events)
- **Title:** Aid rendered to \[romulan_nova_rescue_planet.GetName\] (text key `STH_admonition.145.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_marsColonies` ([image](https://www.stnewhorizons.org/pictures/marsColonies.webp))
- **Source file:** `STH_admonition_events.txt`

## Description

Tireless work has taken place by the relief teams to aid \[romulan_nova_rescue_planet.GetName\], relief teams were able to stabilize the damaged ship building facilities and put out the majority of the raging fires, the planet will still take time to heal, but the work done by the relief teams will go along way to speed up the process and prevent any further deaths.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Controlled Planet:**
  - **Where:**
    - Has Carrier Flag: Romulan Nova Rescue Planet
  - -55 Add Planet Devastation
  - Apply modifier **"Citizen Happiness"** for 720 days
  - Remove modifier **"This Planet Burns"**
  - Remove planet flag *"planetDevastationTarget"*

## Options (1)

1. Good News.

## Option 1 of 1: Good News.

Button text key: `sth_good_news`

### Effects

- Trigger event [STH_admonition.150](https://www.stnewhorizons.org/ai/events/STH_admonition.150.md) after 3 days
- Remove country flag *"utopia_destroyed"*

### Triggers events

- [Children of \[romulan_nova_rescue_planet.GetName\] Aftermath](https://www.stnewhorizons.org/ai/events/STH_admonition.150.md) (`STH_admonition.150`)

## Triggers (1)

Events this event fires:

- [Children of \[romulan_nova_rescue_planet.GetName\] Aftermath](https://www.stnewhorizons.org/ai/events/STH_admonition.150.md) (`STH_admonition.150`) - from option 1

## Event Chain

Part of a chain of 27 events linked by triggering. Chain start: [The Romulan Empire requires aid](https://www.stnewhorizons.org/ai/events/STH_admonition.107.md) (`STH_admonition.107`); this event is at depth 7.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [The Romulan Empire requires aid](https://www.stnewhorizons.org/ai/events/STH_admonition.107.md) (`STH_admonition.107`)
- depth 1: [Romulan Sun Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.108.md) (`STH_admonition.108`)
- depth 2: [`STH_admonition.112`](https://www.stnewhorizons.org/ai/events/STH_admonition.112.md)
- depth 3: [Romulan Sun Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.113.md) (`STH_admonition.113`)
- depth 4: [Supernova Refugee Crisis](https://www.stnewhorizons.org/ai/events/STH_admonition.155.md) (`STH_admonition.155`)
- depth 5: [Synthetics Expert Resigns](https://www.stnewhorizons.org/ai/events/STH_admonition.152.md) (`STH_admonition.152`)
- depth 6: [Children of \[romulan_nova_rescue_planet.GetName\] Aftermath](https://www.stnewhorizons.org/ai/events/STH_admonition.150.md) (`STH_admonition.150`)
- depth 7: [Aid rendered to \[romulan_nova_rescue_planet.GetName\]](https://www.stnewhorizons.org/ai/events/STH_admonition.145.md) (`STH_admonition.145`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
