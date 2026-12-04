# Supernova Refugee Crisis

- **Type:** Event
- **ID:** `STH_admonition.155`
- **Listed in:** [Events > STH_admonition](https://www.stnewhorizons.org/ai/events/groups/sth-admonition.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_admonition&selectedEvent=STH_admonition.155](https://www.stnewhorizons.org/events.html?namespace=STH_admonition&selectedEvent=STH_admonition.155)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_admonition` (faction: generic, category: misc, 98 events)
- **Title:** Supernova Refugee Crisis (text key `STH_admonition.155.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `earth_room` ([image](https://www.stnewhorizons.org/pictures/earth_room.webp))
- **Source file:** `STH_admonition_events.txt`

## Description

Greetings, you may know me, I am \[romulan_nova_mercy_leader.GetName\] and I have served the \[Root.GetName\] faithfully for many years.

Never in all my years of service have I come across a more critical humanitarian crisis as that facing the people of Romulus. The destruction of their star poses the biggest loss of life seen in our lifetime.

I urge us to make every effort to make room for these Romulan's in need.

## Trigger Conditions

The event can only fire if:

- Country flag *"romulan_nova_rescue_country"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remember this as target *"romulan_nova_rescue_temp"*
- **Pick a random owned leader:**
  - **Where:**
    - Is Stnh Commander: **yes**
  - **Weights:**
    - `base = 1`
    - **Modifier:**
      - `add = 10000`
      - Leader flag *"jeanlucPicard"* is set
    - **Modifier:**
      - `add = 10`
      - Leader flag *"raffaelamusiker"* is set
    - **Modifier:**
      - `add = 100`
      - Is Hero: **yes**
    - **Modifier:**
      - `add = 5`
      - Is Species: Humanoid
  - Set leader flag *"romulan_nova_mercy_leader"*
  - Remember this as target *"romulan_nova_mercy_leader"*
- **Pick a random owned planet:**
  - **Where:**
    - Free housing: more than 0
    - **Habitability:**
      - Who: Event Target:RomulanSpecies
      - Value: more than 0.3
    - Is not the capital
  - Remember this as target *"ROMsettlePlanet1"*
- **Pick a random owned planet:**
  - **Where:**
    - Free housing: more than 0
    - **Habitability:**
      - Who: Event Target:RomulanSpecies
      - Value: more than 0.3
    - Is not the capital
    - **None of these:**
      - Target "ROMsettlePlanet1" exists AND Is the same as Target "ROMsettlePlanet1"
  - Remember this as target *"ROMsettlePlanet2"*
- **Pick a random owned planet:**
  - **Where:**
    - Free housing: more than 0
    - **Habitability:**
      - Who: Event Target:RomulanSpecies
      - Value: more than 0.3
    - Is not the capital
    - **None of these:**
      - Target "ROMsettlePlanet1" exists AND Is the same as Target "ROMsettlePlanet1"
      - Target "ROMsettlePlanet2" exists AND Is the same as Target "ROMsettlePlanet2"
  - Remember this as target *"ROMsettlePlanet3"*

## Options (6)

1. Allow settling on \[ROMsettlePlanet1.GetName\].
2. Allow settling on \[ROMsettlePlanet2.GetName\].
3. Allow settling on \[ROMsettlePlanet3.GetName\].
4. Allow settling on \[ROMsettlePlanet1.GetName\], \[ROMsettlePlanet2.GetName\] and \[ROMsettlePlanet3.GetName\].
5. They shall have no home here.
6. Revise list.

## Option 1 of 6: Allow settling on \[ROMsettlePlanet1.GetName\].

Button text key: `STH_admonition.155.a`

### Shows if

The option is only shown if:

- Target "ROMsettlePlanet1" exists

### Effects

- **Response text:** I shall make it so.
- **Target "ROMsettlePlanet1":**
  - **Create Pop Group:**
    - Species: Event Target:RomulanSpecies
  - Apply modifier **"Housing our Enemy"** for 1800 days
- **Pick a random country:**
  - **Where:**
    - Country flag *"romulan_star_empire"* is set
  - Apply opinion modifier *"opinion_large_boost"* towards Target "romulan nova rescue temp"

## Option 2 of 6: Allow settling on \[ROMsettlePlanet2.GetName\].

Button text key: `STH_admonition.155.b`

### Shows if

The option is only shown if:

- Target "ROMsettlePlanet2" exists

### Effects

- **Response text:** I shall make it so.
- **Target "ROMsettlePlanet2":**
  - **Create Pop Group:**
    - Species: Event Target:RomulanSpecies
  - Apply modifier **"Housing our Enemy"** for 1800 days
- **Pick a random country:**
  - **Where:**
    - Country flag *"romulan_star_empire"* is set
  - Apply opinion modifier *"opinion_large_boost"* towards Target "romulan nova rescue temp"

## Option 3 of 6: Allow settling on \[ROMsettlePlanet3.GetName\].

Button text key: `STH_admonition.155.c`

### Shows if

The option is only shown if:

- Target "ROMsettlePlanet3" exists

### Effects

- **Response text:** I shall make it so.
- **Target "ROMsettlePlanet3":**
  - **Create Pop Group:**
    - Species: Event Target:RomulanSpecies
  - Apply modifier **"Housing our Enemy"** for 1800 days
- **Pick a random country:**
  - **Where:**
    - Country flag *"romulan_star_empire"* is set
  - Apply opinion modifier *"opinion_large_boost"* towards Target "romulan nova rescue temp"

## Option 4 of 6: Allow settling on \[ROMsettlePlanet1.GetName\], \[ROMsettlePlanet2.GetName\] and \[ROMsettlePlanet3.GetName\].

Button text key: `STH_admonition.155.d`

### Shows if

The option is only shown if:

- Target "ROMsettlePlanet1" exists
- Target "ROMsettlePlanet2" exists
- Target "ROMsettlePlanet3" exists

### Effects

- **Response text:** I shall make it so.
- **Target "ROMsettlePlanet1":**
  - **Create Pop Group:**
    - Species: Event Target:RomulanSpecies
  - Apply modifier **"Housing our Enemy"** for 1800 days
- **Target "ROMsettlePlanet2":**
  - **Create Pop Group:**
    - Species: Event Target:RomulanSpecies
  - Apply modifier **"Housing our Enemy"** for 1800 days
- **Target "ROMsettlePlanet3":**
  - **Create Pop Group:**
    - Species: Event Target:RomulanSpecies
  - Apply modifier **"Housing our Enemy"** for 1800 days
- **Pick a random country:**
  - **Where:**
    - Country flag *"romulan_star_empire"* is set
  - Apply opinion modifier *"opinion_large_boost"* towards Target "romulan nova rescue temp"

## Option 5 of 6: They shall have no home here.

Button text key: `STH_admonition.155.e`

### Effects

- **Response text:** Then consider this my resignation.
- **Pick a random country:**
  - **Where:**
    - Country flag *"romulan_star_empire"* is set
  - Apply opinion modifier *"opinion_insult"* towards Target "romulan nova rescue temp"
- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"romulan_nova_mercy_leader"* is set
  - Set leader flag *"silentDeath"*
  - Exile leader as: romulan_nova_mercy_leader_exile

### Flags set

`silentDeath`

## Option 6 of 6: Revise list.

Button text key: `STH_borg_story.200.f`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_admonition.152](https://www.stnewhorizons.org/ai/events/STH_admonition.152.md)

### Triggers events

- [Synthetics Expert Resigns](https://www.stnewhorizons.org/ai/events/STH_admonition.152.md) (`STH_admonition.152`)

## Triggered By (1)

Events that fire this event:

- [Romulan Sun Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.113.md) (`STH_admonition.113`) - via option 1 "Begin the Operation."

## Triggers (1)

Events this event fires:

- [Synthetics Expert Resigns](https://www.stnewhorizons.org/ai/events/STH_admonition.152.md) (`STH_admonition.152`) - from option 6

## Event Chain

Part of a chain of 27 events linked by triggering. Chain start: [The Romulan Empire requires aid](https://www.stnewhorizons.org/ai/events/STH_admonition.107.md) (`STH_admonition.107`); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [The Romulan Empire requires aid](https://www.stnewhorizons.org/ai/events/STH_admonition.107.md) (`STH_admonition.107`)
- depth 1: [Romulan Sun Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.108.md) (`STH_admonition.108`)
- depth 2: [`STH_admonition.112`](https://www.stnewhorizons.org/ai/events/STH_admonition.112.md)
- depth 3: [Romulan Sun Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.113.md) (`STH_admonition.113`)
- depth 4: [Supernova Refugee Crisis](https://www.stnewhorizons.org/ai/events/STH_admonition.155.md) (`STH_admonition.155`) <- **this event**

## Flags set by this event

`romulan_nova_mercy_leader`, `silentDeath`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
