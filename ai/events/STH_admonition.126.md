# Children of \[romulan_nova_rescue_planet.GetName\]

- **Type:** Event
- **ID:** `STH_admonition.126`
- **Listed in:** [Events > STH_admonition](https://www.stnewhorizons.org/ai/events/groups/sth-admonition.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_admonition&selectedEvent=STH_admonition.126](https://www.stnewhorizons.org/events.html?namespace=STH_admonition&selectedEvent=STH_admonition.126)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_admonition` (faction: generic, category: misc, 98 events)
- **Title:** Children of \[romulan_nova_rescue_planet.GetName\] (text key `STH_admonition.126.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_marsAttack3` ([image](https://www.stnewhorizons.org/pictures/marsAttack3.webp))
- **Source file:** `STH_admonition_events.txt`

## Description

The rogue synths have captured a number of vessels and are looking to make a final bombing run against \[romulan_nova_rescue_planet.GetName\], should they be successful the death toll would be staggering, all ships in the area must convene on the androids vessels and put an end to this attack before any more lives are lost.

The attack has been devastating, but we could lose the whole planet if those attack ships are allowed to complete their attack.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Abort Special Project:**
  - Type: Use Synthetics Work force to boost production
  - Location: Event Target:Romulan Nova Rescue Planet
- Set country flag *"children_of_mars_devastation"*
- **Create a new species:**
  - Name: Compromised Synths
  - Class: Android
  - Portrait: Data 01
  - **Traits:**
    - Trait: Android
    - Trait: Custom-Made
- **Last Created Species:**
  - Remember this globally as target *"compromised_synthSpecies"*
- **Create a new country:**
  - Name: Compromised A500 Synths
  - Type: Enclave
  - Auto Delete: **no**
  - Species: Event Target:Compromised SynthSpecies
  - **Flag:**
    - **Icon:**
      - Category: Zoological
      - File: Flag Zoological 4.Dds
    - **Background:**
      - Category: Backgrounds
      - File: Circle.Dds
    - **Colors:**
      - red
      - black
      - null
      - null
  - **Ethos:**
    - Ethic: Militarist
- **The newly created country:**
  - Set country flag *"compromised_synths"*
  - Remember this as target *"compromised_synths"*
  - **Set Faction Hostility:**
    - Become hostile towards yes
- **Create a new fleet:**
  - Name: Compromised Synths
  - **Settings:**
    - Can Upgrade: **no**
    - Can Disband: **no**
    - Can Change Composition: **no**
    - Can Change Leader: **no**
    - Uses Naval Capacity: **no**
- **The newly created fleet:**
  - Transfer ownership to: Target "compromised synths"
  - **Create a new ship:**
    - Name:
    - Design: Generic TMP Era Ship
    - Graphical Culture: Andorian 01
  - **Create a new ship:**
    - Name:
    - Design: Generic TMP Era Ship
    - Graphical Culture: Bajoran 01
  - **Create a new ship:**
    - Name:
    - Design: Yridian Destroyer
  - **Create a new ship:**
    - Name:
    - Design: Amarie Cruiser
  - **Create a new ship:**
    - Name:
    - Design: Miradorn Raider
  - **Create a new ship:**
    - Name:
    - Design: Yridian Destroyer
  - **Create a new ship:**
    - Name:
    - Design: Amarie Cruiser
  - **Create a new ship:**
    - Name:
    - Design: Miradorn Raider
  - **Create a new ship:**
    - Name:
    - Design: Modi'in Class
    - Graphical Culture: In Federation
  - **Create a new ship:**
    - Name:
    - Design: Generic TMP Era Ship
    - Graphical Culture: Bajoran 01
  - **Create a new ship:**
    - Name:
    - Design: Generic TMP Era Ship
    - Graphical Culture: Bajoran 01
  - **Create a new ship:**
    - Name:
    - Design: Generic TMP Era Ship
    - Graphical Culture: Tellarite 01
  - **Create a new ship:**
    - Name:
    - Design: NAME Black Earl
    - Graphical Culture: Pirate 01
  - **Create a new ship:**
    - Name:
    - Design: Generic TMP Era Ship
    - Graphical Culture: Vidiian 01
  - **Create a new ship:**
    - Name:
    - Design: Modi'in Class
    - Graphical Culture: In Federation
  - **Create a new ship:**
    - Name:
    - Design: NAME Reaver
    - Graphical Culture: Pirate 01
  - **Create a new ship:**
    - Name:
    - Design: NAME Reaver
    - Graphical Culture: Pirate 01
  - **Create a new ship:**
    - Name:
    - Design: Yridian Destroyer
  - **Create a new ship:**
    - Name:
    - Design: Amarie Cruiser
    - Graphical Culture: Cardassian 01
  - **Create a new ship:**
    - Name:
    - Design: NAME Black Earl
    - Graphical Culture: Pirate 01
  - **Create a new ship:**
    - Name:
    - Design: NAME Reaver
    - Graphical Culture: Pirate 01
  - **Create a new ship:**
    - Name:
    - Design: NAME Reaver
    - Graphical Culture: Pirate 01
  - **Create a new ship:**
    - Name:
    - Design: NAME Reaver
    - Graphical Culture: Pirate 01
  - **Create a new ship:**
    - Name:
    - Design: Modi'in Class
    - Graphical Culture: In Federation
  - **Create a new ship:**
    - Name:
    - Design: Rom Bop Rea
    - Graphical Culture: Romulan
    - Prefix: **no**
  - **Create a new ship:**
    - Name:
    - Design: Yridian Destroyer
  - **Create a new ship:**
    - Name:
    - Design: Amarie Cruiser
  - **Create a new ship:**
    - Name:
    - Design: Miradorn Raider
  - **Create a new ship:**
    - Name:
    - Design: Miradorn Raider
    - Graphical Culture: Tellarite 01
  - **Create a new ship:**
    - Name:
    - Design: Modi'in Class
    - Graphical Culture: In Federation
  - **Create a new ship:**
    - Name:
    - Design: Modi'in Class
    - Graphical Culture: In Federation
  - **Set Location:**
    - **Target:** event_target:romulan_nova_rescue_planet
    - +100 Distance
    - Angle:
  - Apply Era Buff: **yes**
  - **Every Owned Ship:**
    - Apply modifier **"Crewed by Rogue AI"**
  - **The owner:**
    - **Create a new leader:**
      - Class: Commander
      - Species: Event Target:Compromised SynthSpecies
      - Name: F-8
      - Skill:
  - Assign leader: last_created_leader

## Options (1)

1. The planet burns.

## Option 1 of 1: The planet burns.

Button text key: `STH_admonition.126.a`

### Effects

- Set country flag *"utopia_destroyed"* (6 years)
- ***Behind the scenes:***
  - Trigger event [STH_synthetics.1](https://www.stnewhorizons.org/ai/events/STH_synthetics.1.md) after 3600 days (random delay up to 360 days)
  - **For every country:**
    - **Where:**
      - Has communications with Target "romulan nova rescue country"
      - **Not:** Is the same as Target "romulan nova rescue country"
    - Trigger event [STH_admonition.127](https://www.stnewhorizons.org/ai/events/STH_admonition.127.md)

### Triggers events

- [Devastating Synth attack against \[romulan_nova_rescue_country.GetName\]](https://www.stnewhorizons.org/ai/events/STH_admonition.127.md) (`STH_admonition.127`)
- [`STH_synthetics.1`](https://www.stnewhorizons.org/ai/events/STH_synthetics.1.md)

### Flags set

`utopia_destroyed`

## Triggered By (1)

Events that fire this event:

- [Children of \[romulan_nova_rescue_planet.GetName\]](https://www.stnewhorizons.org/ai/events/STH_admonition.125.md) (`STH_admonition.125`) - via option 1 "What is happening?"

## Triggers (2)

Events this event fires:

- [Devastating Synth attack against \[romulan_nova_rescue_country.GetName\]](https://www.stnewhorizons.org/ai/events/STH_admonition.127.md) (`STH_admonition.127`) - from option 1
- [`STH_synthetics.1`](https://www.stnewhorizons.org/ai/events/STH_synthetics.1.md) - from option 1

## Event Chain

Part of a chain of 35 events linked by triggering. Chain start: [Solar flare causes system wide damage](https://www.stnewhorizons.org/ai/events/STH_admonition.103.md) (`STH_admonition.103`); this event is at depth 5.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Solar flare causes system wide damage](https://www.stnewhorizons.org/ai/events/STH_admonition.103.md) (`STH_admonition.103`)
- depth 1: [Romulan star goes Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.136.md) (`STH_admonition.136`)
- depth 2: [Romulan Sun Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.122.md) (`STH_admonition.122`)
- depth 3: [Children of \[romulan_nova_rescue_planet.GetName\]](https://www.stnewhorizons.org/ai/events/STH_admonition.124.md) (`STH_admonition.124`)
- depth 4: [Children of \[romulan_nova_rescue_planet.GetName\]](https://www.stnewhorizons.org/ai/events/STH_admonition.125.md) (`STH_admonition.125`)
- depth 5: [Children of \[romulan_nova_rescue_planet.GetName\]](https://www.stnewhorizons.org/ai/events/STH_admonition.126.md) (`STH_admonition.126`) <- **this event**

## Flags set by this event

`children_of_mars_devastation`, `compromised_synths`, `utopia_destroyed`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
