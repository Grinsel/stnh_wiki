# Attack Defeated

- **Type:** Event
- **ID:** `STH_war_story.7`
- **Listed in:** [Events > STH_war_story](https://www.stnewhorizons.org/ai/events/groups/sth-war-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_war_story&selectedEvent=STH_war_story.7](https://www.stnewhorizons.org/events.html?namespace=STH_war_story&selectedEvent=STH_war_story.7)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_war_story` (faction: generic, category: story, 88 events)
- **Title:** Attack Defeated (text key `STH_war_story.7.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_starshipExplosion` ([image](https://www.stnewhorizons.org/pictures/starshipExplosion.webp))
- **Source file:** `STH_war_story_events.txt`

## Description

Our fleet has held off the attack by our supposed allies, but before we could scan the ships they appear to self-destruct! This behaviour is very out of character and extremely concerning, we should contact them immediately and demand an explanation.

## Trigger Conditions

The event can only fire if:

- **Not:** Global flag *"earth_rom_unity_attack_1_complete"* is set
- FROM exists
- **FROM:**
  - Country flag *"romulan_fake_andorian"* is set OR Country flag *"romulan_fake_vulcan"* is set OR Country flag *"romulan_fake_earth"* is set
- **FromFromFrom:**
  - Fleet flag *"romulan_fake_andorian_fleet"* is set OR Fleet flag *"romulan_fake_vulcan_fleet"* is set OR Fleet flag *"romulan_fake_earth_fleet"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"romulan_fake_andorian"* is set OR Country flag *"romulan_fake_vulcan"* is set OR Country flag *"romulan_fake_earth"* is set
  - Destroy country: yes

## Options (1)

1. We have an inbound communication.

## Option 1 of 1: We have an inbound communication.

Button text key: `STH_war_story.7.a`

### Effects

- Set global flag *"earth_rom_unity_attack_1_complete"*
- Trigger event [STH_war_story.9](https://www.stnewhorizons.org/ai/events/STH_war_story.9.md) after 1 days
- ***Behind the scenes:***
  - **Pick a random country:**
    - **Where:**
      - Country flag *"romulan_star_empire"* is set
    - Trigger event [STH_war_story.8](https://www.stnewhorizons.org/ai/events/STH_war_story.8.md) after 4 days

### Triggers events

- [Battle Report](https://www.stnewhorizons.org/ai/events/STH_war_story.8.md) (`STH_war_story.8`)
- [Ally under attack](https://www.stnewhorizons.org/ai/events/STH_war_story.9.md) (`STH_war_story.9`)

### Flags set

`earth_rom_unity_attack_1_complete`

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_fleet_destroyed_perp`

## Triggers (2)

Events this event fires:

- [Battle Report](https://www.stnewhorizons.org/ai/events/STH_war_story.8.md) (`STH_war_story.8`) - from option 1
- [Ally under attack](https://www.stnewhorizons.org/ai/events/STH_war_story.9.md) (`STH_war_story.9`) - from option 1

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [Attack Defeated](https://www.stnewhorizons.org/ai/events/STH_war_story.7.md) (`STH_war_story.7`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Attack Defeated](https://www.stnewhorizons.org/ai/events/STH_war_story.7.md) (`STH_war_story.7`) <- **this event**
- depth 1: [Battle Report](https://www.stnewhorizons.org/ai/events/STH_war_story.8.md) (`STH_war_story.8`)
- depth 1: [Ally under attack](https://www.stnewhorizons.org/ai/events/STH_war_story.9.md) (`STH_war_story.9`)

## Flags set by this event

`earth_rom_unity_attack_1_complete`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
