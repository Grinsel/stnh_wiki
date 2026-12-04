# Ro Laren

- **Type:** Event
- **ID:** `STH_hero_mechanics.156`
- **Listed in:** [Events > STH_hero_mechanics](https://www.stnewhorizons.org/ai/events/groups/sth-hero-mechanics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_hero_mechanics&selectedEvent=STH_hero_mechanics.156](https://www.stnewhorizons.org/events.html?namespace=STH_hero_mechanics&selectedEvent=STH_hero_mechanics.156)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_hero_mechanics` (faction: generic, category: misc, 60 events)
- **Title:** Ro Laren (text key `STH_hero_mechanics.156.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `starfleettng_room` ([image](https://www.stnewhorizons.org/pictures/starfleettng_room.webp))
- **Source file:** `STH_hero_mechanics.txt`

## Description

Greetings I am \[hero_choice_1.GetName\] and I am preparing to lead the investigation into the bombings on \[bajoran_rebels_target.GetName\].

Starfleet has provided the services of a Bajoran national, Ro Laren, currently serving time in a penal colony for causing the deaths of a number of her crew mates whilst on a mission with the USS Wellington. Our diplomatic services believe that Ro would be able to provide valuable insights into the Bajoran cell but be warned of her reputation with her fellow officers. Many believe she has no right to be free from her confinement.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned leader:**
  - **Where:**
    - Is Hero: **yes**
    - Is Stnh Commander: **yes**
  - **Weights:**
    - `base = 1`
    - **Modifier:**
      - `factor = 1000`
      - Leader flag *"jeanlucPicard"* is set
  - Remember this as target *"hero_choice_1"*
- **Pick a random owned leader:**
  - **Where:**
    - Is Hero: **yes**
    - Is Stnh Commander: **yes**
    - **Not:** Is the same as Target "hero choice 1"
  - Remember this as target *"hero_choice_2"*
- **Pick a random owned leader:**
  - **Where:**
    - Is Stnh Commander: **yes**
    - **None of these:**
      - Is the same as Target "hero choice 1"
      - Is the same as Target "hero choice 2"
  - Remember this as target *"hero_choice_3"*
- **Pick a random owned leader:**
  - **Where:**
    - Is Stnh Commander: **yes**
    - **None of these:**
      - Is the same as Target "hero choice 1"
      - Is the same as Target "hero choice 2"
      - Is the same as Target "hero choice 3"
  - Remember this as target *"hero_choice_4"*

## Options (9)

1. Tell me more about Ro Laren.
2. Send \[hero_choice_1.GetName\] without Ensign Ro.
3. Send \[hero_choice_1.GetName\] with Ensign Ro.
4. Send \[hero_choice_2.GetName\] without Ensign Ro.
5. Send \[hero_choice_2.GetName\] with Ensign Ro.
6. Send \[hero_choice_3.GetName\] without Ensign Ro.
7. Send \[hero_choice_3.GetName\] with Ensign Ro.
8. Send \[hero_choice_4.GetName\] without Ensign Ro.
9. Send \[hero_choice_4.GetName\] with Ensign Ro.

## Option 1 of 9: Tell me more about Ro Laren.

Button text key: `STH_hero_mechanics.156.a`

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** Ro Laren, grew up under the Cardassian occupation of her people, but served with distinction in Starfleet until her actions during an away mission led to the deaths of eight of her away team.

## Option 2 of 9: Send \[hero_choice_1.GetName\] without Ensign Ro.

Button text key: `STH_hero_mechanics.156.b`

### Shows if

The option is only shown if:

- Target "hero choice 1" exists

### Effects

- **Enable special project:**
  - Name: Investigate terror attack
  - Location: Event Target:Bajoran Rebels Target
- **Target "hero choice 1":**
  - Gain trait: **On Assignment**
  - Set leader flag *"ensign_ro_leader"*
- Set country flag *"hero_mission_ro_laren_no"*
- Custom Gui: STH Yellow Option

### Flags set

`ensign_ro_leader`, `hero_mission_ro_laren_no`

## Option 3 of 9: Send \[hero_choice_1.GetName\] with Ensign Ro.

Button text key: `STH_hero_mechanics.156.c`

### Shows if

The option is only shown if:

- Target "hero choice 1" exists

### Effects

- Huge Fixed Influence Cost: **yes**
- **Enable special project:**
  - Name: Investigate terror attack
  - Location: Event Target:Bajoran Rebels Target
- **Target "hero choice 1":**
  - Gain trait: **On Assignment**
  - Set leader flag *"ensign_ro_leader"*
- Custom Gui: STH Green Option
- Set country flag *"hero_mission_ro_laren_yes"*

### Flags set

`ensign_ro_leader`, `hero_mission_ro_laren_yes`

## Option 4 of 9: Send \[hero_choice_2.GetName\] without Ensign Ro.

Button text key: `STH_hero_mechanics.156.d`

### Shows if

The option is only shown if:

- Target "hero choice 2" exists

### Effects

- **Enable special project:**
  - Name: Investigate terror attack
  - Location: Event Target:Bajoran Rebels Target
- **Target "hero choice 2":**
  - Gain trait: **On Assignment**
  - Set leader flag *"ensign_ro_leader"*
- Set country flag *"hero_mission_ro_laren_no"*
- Custom Gui: STH Yellow Option

### Flags set

`ensign_ro_leader`, `hero_mission_ro_laren_no`

## Option 5 of 9: Send \[hero_choice_2.GetName\] with Ensign Ro.

Button text key: `STH_hero_mechanics.156.e`

### Shows if

The option is only shown if:

- Target "hero choice 2" exists

### Effects

- Huge Fixed Influence Cost: **yes**
- **Enable special project:**
  - Name: Investigate terror attack
  - Location: Event Target:Bajoran Rebels Target
- **Target "hero choice 2":**
  - Gain trait: **On Assignment**
  - Set leader flag *"ensign_ro_leader"*
- Custom Gui: STH Green Option
- Set country flag *"hero_mission_ro_laren_yes"*

### Flags set

`ensign_ro_leader`, `hero_mission_ro_laren_yes`

## Option 6 of 9: Send \[hero_choice_3.GetName\] without Ensign Ro.

Button text key: `STH_hero_mechanics.156.f`

### Shows if

The option is only shown if:

- Target "hero choice 3" exists

### Effects

- **Enable special project:**
  - Name: Investigate terror attack
  - Location: Event Target:Bajoran Rebels Target
- **Target "hero choice 3":**
  - Gain trait: **On Assignment**
  - Set leader flag *"ensign_ro_leader"*
- Set country flag *"hero_mission_ro_laren_no"*
- Custom Gui: STH Yellow Option

### Flags set

`ensign_ro_leader`, `hero_mission_ro_laren_no`

## Option 7 of 9: Send \[hero_choice_3.GetName\] with Ensign Ro.

Button text key: `STH_hero_mechanics.156.g`

### Shows if

The option is only shown if:

- Target "hero choice 3" exists

### Effects

- Huge Fixed Influence Cost: **yes**
- **Enable special project:**
  - Name: Investigate terror attack
  - Location: Event Target:Bajoran Rebels Target
- **Target "hero choice 3":**
  - Gain trait: **On Assignment**
  - Set leader flag *"ensign_ro_leader"*
- Custom Gui: STH Green Option
- Set country flag *"hero_mission_ro_laren_yes"*

### Flags set

`ensign_ro_leader`, `hero_mission_ro_laren_yes`

## Option 8 of 9: Send \[hero_choice_4.GetName\] without Ensign Ro.

Button text key: `STH_hero_mechanics.156.h`

### Shows if

The option is only shown if:

- Target "hero choice 4" exists

### Effects

- **Enable special project:**
  - Name: Investigate terror attack
  - Location: Event Target:Bajoran Rebels Target
- **Target "hero choice 4":**
  - Gain trait: **On Assignment**
  - Set leader flag *"ensign_ro_leader"*
- Set country flag *"hero_mission_ro_laren_no"*
- Custom Gui: STH Yellow Option

### Flags set

`ensign_ro_leader`, `hero_mission_ro_laren_no`

## Option 9 of 9: Send \[hero_choice_4.GetName\] with Ensign Ro.

Button text key: `STH_hero_mechanics.156.i`

### Shows if

The option is only shown if:

- Target "hero choice 4" exists

### Effects

- Huge Fixed Influence Cost: **yes**
- **Enable special project:**
  - Name: Investigate terror attack
  - Location: Event Target:Bajoran Rebels Target
- **Target "hero choice 4":**
  - Gain trait: **On Assignment**
  - Set leader flag *"ensign_ro_leader"*
- Custom Gui: STH Green Option
- Set country flag *"hero_mission_ro_laren_yes"*

### Flags set

`ensign_ro_leader`, `hero_mission_ro_laren_yes`

## Triggered By (1)

Events that fire this event:

- [Incoming Message from Cardassia Prime](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.152.md) (`STH_hero_mechanics.152`) - via option 1 "We shall investigate."

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [Terrorist Attack on \[bajoran_rebels_target.GetName\]](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.150.md) (`STH_hero_mechanics.150`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Terrorist Attack on \[bajoran_rebels_target.GetName\]](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.150.md) (`STH_hero_mechanics.150`)
- depth 1: [Cardassian planet attacked](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.151.md) (`STH_hero_mechanics.151`)
- depth 1: [Incoming Message from Cardassia Prime](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.152.md) (`STH_hero_mechanics.152`)
- depth 2: [Federation refuse our Request](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.153.md) (`STH_hero_mechanics.153`)
- depth 2: [Federation condemns the Bajoran Republic](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.154.md) (`STH_hero_mechanics.154`)
- depth 2: [Federations wishes to investigate](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.155.md) (`STH_hero_mechanics.155`)
- depth 2: [Ro Laren](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.156.md) (`STH_hero_mechanics.156`) <- **this event**

## Flags set by this event

`ensign_ro_leader`, `hero_mission_ro_laren_no`, `hero_mission_ro_laren_yes`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
