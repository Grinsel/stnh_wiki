# Children of \[romulan_nova_rescue_planet.GetName\]

- **Type:** Event
- **ID:** `STH_admonition.124`
- **Listed in:** [Events > STH_admonition](https://www.stnewhorizons.org/ai/events/groups/sth-admonition.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_admonition&selectedEvent=STH_admonition.124](https://www.stnewhorizons.org/events.html?namespace=STH_admonition&selectedEvent=STH_admonition.124)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_admonition` (faction: generic, category: misc, 98 events)
- **Title:** Children of \[romulan_nova_rescue_planet.GetName\] (text key `STH_admonition.124.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_marsAttack1` ([image](https://www.stnewhorizons.org/pictures/marsAttack1.webp))
- **Source file:** `STH_admonition_events.txt`

## Description

\[Root.GetRulerTitle\] \[Root.GetRulerName\], devastating news! The planet \[romulan_nova_rescue_planet.GetName\] burns, our fleets in orbit are in ruin, it appears the Android workforce which had proved so valuable has turned on us. Reports from across the planet's surface and shipbuilding facilities indicate that thousands are dead or injured and sound of explosions ring out across the world.

## Trigger Conditions

The event can only fire if:

- Global flag *"children_of_mars_attack"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned fleet:**
  - **Where:**
    - Fleet flag *"synth_expert_1_fleet"* is set
  - Set Event Locked: **no**
- **If the following is true:**
  - Country flag *"admonition_scientist"* is set
- **Then do:**
  - **Pick a random owned planet:**
    - **Where:**
      - **The planet:**
        - Has Carrier Flag: Romulan Nova Rescue Planet
    - +30 Add Planet Devastation
- **If the following is true:**
  - **Not:** Country flag *"admonition_scientist"* is set
- **Then do:**
  - **Pick a random owned planet:**
    - **Where:**
      - **The planet:**
        - Has Carrier Flag: Romulan Nova Rescue Planet
    - **Randomly choose one of:**
      - **33:**
        - +20 Add Planet Devastation
      - **33:**
        - +30 Add Planet Devastation
      - **33:**
        - +40 Add Planet Devastation
- **Random Ambient Object:**
  - **Where:**
    - Has Ambient Object Flag: Sth Rescue Transport 1
  - Destroy Ambient Object: This
- **Random Ambient Object:**
  - **Where:**
    - Has Ambient Object Flag: Sth Rescue Transport 2
  - Destroy Ambient Object: This
- **Random Ambient Object:**
  - **Where:**
    - Has Ambient Object Flag: Sth Rescue Transport 3
  - Destroy Ambient Object: This
- **Random Ambient Object:**
  - **Where:**
    - Has Ambient Object Flag: Sth Rescue Transport 4
  - Destroy Ambient Object: This
- **Random Ambient Object:**
  - **Where:**
    - Has Ambient Object Flag: Sth Rescue Transport 5
  - Destroy Ambient Object: This
- **Random Ambient Object:**
  - **Where:**
    - Has Ambient Object Flag: Sth Rescue Transport 6
  - Destroy Ambient Object: This
- **Random Ambient Object:**
  - **Where:**
    - Has Ambient Object Flag: Sth Rescue Transport 7
  - Destroy Ambient Object: This
- **Random Ambient Object:**
  - **Where:**
    - Has Ambient Object Flag: Sth Rescue Transport 8
  - Destroy Ambient Object: This
- **Random Ambient Object:**
  - **Where:**
    - Has Ambient Object Flag: Sth Rescue Transport 9
  - Destroy Ambient Object: This
- **Random Ambient Object:**
  - **Where:**
    - Has Ambient Object Flag: Sth Rescue Transport 10
  - Destroy Ambient Object: This
- **Random Ambient Object:**
  - **Where:**
    - Has Ambient Object Flag: Sth Rescue Transport 11
  - Destroy Ambient Object: This
- **Create Ambient Object:**
  - Type: Sth Generic Debris
- **Last Created Ambient Object:**
  - **Set Location:**
    - **Target:** event_target:romulan_nova_rescue_planet
    - +10 Distance
    - +50 Angle
  - Set Ambient Object Flag: Sth Com Debris

## Options (1)

1. What is happening?

## Option 1 of 1: What is happening?

Button text key: `STH_admonition.124.a`

### Effects

- Trigger event [STH_admonition.125](https://www.stnewhorizons.org/ai/events/STH_admonition.125.md) after 2 days
- **Abort Special Project:**
  - Type: Rescue Fleet ready for inspection
  - Location: Event Target:Romulan Nova Rescue Planet

### Triggers events

- [Children of \[romulan_nova_rescue_planet.GetName\]](https://www.stnewhorizons.org/ai/events/STH_admonition.125.md) (`STH_admonition.125`)

## Triggered By (1)

Events that fire this event:

- [Romulan Sun Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.122.md) (`STH_admonition.122`) - via option 1 "Launch the attack.", option 2 "Launch the attack.", option 7 "Launch the attack."

## Triggers (1)

Events this event fires:

- [Children of \[romulan_nova_rescue_planet.GetName\]](https://www.stnewhorizons.org/ai/events/STH_admonition.125.md) (`STH_admonition.125`) - from option 1

## Event Chain

Part of a chain of 35 events linked by triggering. Chain start: [Solar flare causes system wide damage](https://www.stnewhorizons.org/ai/events/STH_admonition.103.md) (`STH_admonition.103`); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Solar flare causes system wide damage](https://www.stnewhorizons.org/ai/events/STH_admonition.103.md) (`STH_admonition.103`)
- depth 1: [Romulan star goes Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.136.md) (`STH_admonition.136`)
- depth 2: [Romulan Sun Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.122.md) (`STH_admonition.122`)
- depth 3: [Children of \[romulan_nova_rescue_planet.GetName\]](https://www.stnewhorizons.org/ai/events/STH_admonition.124.md) (`STH_admonition.124`) <- **this event**

## Flags set by this event

`sth_com_debris`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
