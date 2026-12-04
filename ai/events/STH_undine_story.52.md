# Fluidic Rifts

- **Type:** Event
- **ID:** `STH_undine_story.52`
- **Listed in:** [Events > STH_undine_story](https://www.stnewhorizons.org/ai/events/groups/sth-undine-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_undine_story&selectedEvent=STH_undine_story.52](https://www.stnewhorizons.org/events.html?namespace=STH_undine_story&selectedEvent=STH_undine_story.52)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_undine_story` (faction: species_8472, category: story, 66 events)
- **Title:** Fluidic Rifts (text key `STH_undine_story.52.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_kaminar1` ([image](https://www.stnewhorizons.org/pictures/kaminar.webp))
- **Source file:** `STH_undine_story_events.txt`

## Description

A number of our leading experts in fluid have been studying the species through the rift, it is clear they are a threat to our superiority.

Several key locations have been marked where we can breach the barrier between dimensions and force our way into their space, much like they have dare do to us.

These unclean beings dared to enter our domain, this insult cannot go unpunnished, but first we must understand more about them if we are to end the threat they pose to us.

## Trigger Conditions

The event can only fire if:

- Country flag *"undine_vanguard"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set global flag *"fluidic_rift_formed"*
- Add Seen Bypass Type: Fluidic Rift
- Set country flag *"first_fluidic_rift"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"the_borg_collective"* is set
  - Add Seen Bypass Type: Fluidic Rift
  - Remember this as target *"theborg"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"krenim_imperium"* is set
  - Add Seen Bypass Type: Fluidic Rift
  - Remember this as target *"krenim"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"zahl_technocracy"* is set
  - Add Seen Bypass Type: Fluidic Rift
  - Remember this as target *"zahl"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"zahl_technocracy"* is set
  - Add Seen Bypass Type: Fluidic Rift
  - Remember this as target *"zahl"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"hirogen_hunters"* is set
  - Add Seen Bypass Type: Fluidic Rift
  - Remember this as target *"hirogen"*
- **Random Galaxy Planet:**
  - **Where:**
    - Is owned by Target "theborg"
    - Is a colony
    - Is not the capital
  - Remember this as target *"undine_target_1"*
- **Random Galaxy Planet:**
  - **Where:**
    - Is owned by Target "theborg"
    - Is not the capital
    - **Not:** Is the same as Target "undine target 1"
  - Remember this as target *"undine_target_2"*
- **Random Galaxy Planet:**
  - **Where:**
    - Is owned by Target "theborg"
    - Is not the capital
    - **None of these:**
      - Is the same as Target "undine target 1"
      - Is the same as Target "undine target 2"
  - Remember this as target *"undine_target_3"*
- **Random Galaxy Planet:**
  - **Where:**
    - Is owned by Target "krenim" OR Is owned by Target "theborg" OR Is owned by Target "zahl" OR Is owned by Target "hirogen"
    - Is a colony
    - Is not the capital
    - **None of these:**
      - Is the same as Target "undine target 1"
      - Is the same as Target "undine target 2"
      - Is the same as Target "undine target 3"
  - Remember this as target *"undine_target_4"*
- **Random Galaxy Planet:**
  - **Where:**
    - Is owned by Target "krenim"
    - Is not the capital
    - Is a colony
    - **None of these:**
      - Is the same as Target "undine target 1"
      - Is the same as Target "undine target 2"
      - Is the same as Target "undine target 3"
      - Is the same as Target "undine target 4"
  - Remember this as target *"undine_target_5"*

## Options (1)

1. Mark the targets.

## Option 1 of 1: Mark the targets.

Button text key: `STH_undine_story.52.a`

### Effects

- Set country flag *"undine_planet_investigation"*
- **If the following is true:**
  - Target "undine target 1" exists
- **Then do:**
  - **Enable special project:**
    - Name: Investigate \[undine_target_1.GetName\]
    - Location: Event Target:Undine Target 1
- **If the following is true:**
  - Target "undine target 2" exists
- **Then do:**
  - **Enable special project:**
    - Name: Investigate \[undine_target_2.GetName\]
    - Location: Event Target:Undine Target 2
- **If the following is true:**
  - Target "undine target 3" exists
- **Then do:**
  - **Enable special project:**
    - Name: Investigate \[undine_target_3.GetName\]
    - Location: Event Target:Undine Target 3
- **If the following is true:**
  - Target "undine target 4" exists
- **Then do:**
  - **Enable special project:**
    - Name: Investigate \[undine_target_4.GetName\]
    - Location: Event Target:Undine Target 4
- **If the following is true:**
  - Target "undine target 5" exists
- **Then do:**
  - **Enable special project:**
    - Name: Investigate \[undine_target_5.GetName\]
    - Location: Event Target:Undine Target 5

### Flags set

`undine_planet_investigation`

## Triggered By (1)

Events that fire this event:

- [Alien ship found](https://www.stnewhorizons.org/ai/events/STH_undine_story.51.md) (`STH_undine_story.51`) - via option 1 "This is alarming."

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [Alien ship found](https://www.stnewhorizons.org/ai/events/STH_undine_story.51.md) (`STH_undine_story.51`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Alien ship found](https://www.stnewhorizons.org/ai/events/STH_undine_story.51.md) (`STH_undine_story.51`)
- depth 1: [Fluidic Rifts](https://www.stnewhorizons.org/ai/events/STH_undine_story.52.md) (`STH_undine_story.52`) <- **this event**

## Flags set by this event

`first_fluidic_rift`, `fluidic_rift_formed`, `undine_planet_investigation`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
