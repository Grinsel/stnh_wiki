# Attack Averted

- **Type:** Event
- **ID:** `STH_war_story.50`
- **Listed in:** [Events > STH_war_story](https://www.stnewhorizons.org/ai/events/groups/sth-war-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_war_story&selectedEvent=STH_war_story.50](https://www.stnewhorizons.org/events.html?namespace=STH_war_story&selectedEvent=STH_war_story.50)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_war_story` (faction: generic, category: story, 88 events)
- **Title:** Attack Averted (text key `STH_war_story.50.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_starshipExplosion` ([image](https://www.stnewhorizons.org/pictures/starshipExplosion.webp))
- **Source file:** `STH_war_story_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

With the attackers defeated, our Intelligence services have been analyzing the wreckage and the evidence from the previous attacks and with some certainty, they report back their belief that we have been victims of the Romulan Star Empire. From the first strike against us in the minefield to the drone attacks all evidence points towards the involvement of the Romulans. The evidence is compelling enough to allow us to confront the Romulans and demand an explanation or more!

## Description variant 2 of 2

With the attackers defeated, our Intelligence services have been analyzing the wreckage but unfortunately, the lack of evidence obtained during the targeted attacks against us means that they are unable to provide solid evidence as to who is behind the attacks. Many suggest it could either be the Romulan Star Empire or the Klingon Empire, but we do not have enough evidence to convince the Federation Council to accuse either of these major powers.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set global flag *"earth_rom_unity_attack_3_complete"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"romulan_attack_country"* is set
  - Destroy country: yes
- **Randomly choose one of:**
  - **50:**
    - **Modifier:**
      - `add = 1000`
      - Country flag *"earth_romulan_war_evidence_1"* is set
    - **Modifier:**
      - `add = 1000`
      - Country flag *"rom_earth_war_nuke_info_1"* is set
    - Set country flag *"romulan_earth_war_discovered"*
  - **50:**
    - **Modifier:**
      - `add = 1000`
      - **Not:** Country flag *"earth_romulan_war_evidence_1"* is set
    - **Modifier:**
      - `add = 1000`
      - **Not:** Country flag *"rom_earth_war_nuke_info_1"* is set
    - Set country flag *"romulan_earth_war_not_discovered"*

## Options (3)

1. Confront the Romulans.
2. Who is behind this?
3. Who is behind this?

## Option 1 of 3: Confront the Romulans.

Button text key: `STH_war_story.50.a`

### Shows if

The option is only shown if:

- Country flag *"romulan_earth_war_discovered"* is set

### Effects

- Trigger event [STH_war_story.51](https://www.stnewhorizons.org/ai/events/STH_war_story.51.md) after 1 days

### Triggers events

- [Confront the Romulans](https://www.stnewhorizons.org/ai/events/STH_war_story.51.md) (`STH_war_story.51`)

## Option 2 of 3: Who is behind this?

Button text key: `STH_war_story.50.b`

### Shows if

The option is only shown if:

- Country flag *"romulan_earth_war_not_discovered"* is set

### Effects

- Trigger event [STH_war_story.44](https://www.stnewhorizons.org/ai/events/STH_war_story.44.md) after 10 days

### Triggers events

- [Romulans Declare War](https://www.stnewhorizons.org/ai/events/STH_war_story.44.md) (`STH_war_story.44`)

## Option 3 of 3: Who is behind this?

Button text key: `STH_war_story.50.c`

### Shows if

The option is only shown if:

- **None of these:**
  - Country flag *"romulan_earth_war_not_discovered"* is set
  - Country flag *"romulan_earth_war_discovered"* is set

### Effects

- Trigger event [STH_war_story.44](https://www.stnewhorizons.org/ai/events/STH_war_story.44.md) after 10 days

### Triggers events

- [Romulans Declare War](https://www.stnewhorizons.org/ai/events/STH_war_story.44.md) (`STH_war_story.44`)

## Triggered By (1)

Events that fire this event:

- [Message from Earth](https://www.stnewhorizons.org/ai/events/STH_war_story.58.md) (`STH_war_story.58`) - via its own effects (not a specific option)

## Triggers (2)

Events this event fires:

- [Romulans Declare War](https://www.stnewhorizons.org/ai/events/STH_war_story.44.md) (`STH_war_story.44`) - from option 2, option 3
- [Confront the Romulans](https://www.stnewhorizons.org/ai/events/STH_war_story.51.md) (`STH_war_story.51`) - from option 1

## Event Chain

Part of a chain of 34 events linked by triggering. Chain start: [Failed to Defend our Planet](https://www.stnewhorizons.org/ai/events/STH_war_story.41.md) (`STH_war_story.41`); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Failed to Defend our Planet](https://www.stnewhorizons.org/ai/events/STH_war_story.41.md) (`STH_war_story.41`)
- depth 1: [Weak Federation](https://www.stnewhorizons.org/ai/events/STH_war_story.43.md) (`STH_war_story.43`)
- depth 2: [Romulans Declare War](https://www.stnewhorizons.org/ai/events/STH_war_story.44.md) (`STH_war_story.44`)
- depth 3: [Attack Averted](https://www.stnewhorizons.org/ai/events/STH_war_story.50.md) (`STH_war_story.50`) <- **this event**

## Flags set by this event

`earth_rom_unity_attack_3_complete`, `romulan_earth_war_discovered`, `romulan_earth_war_not_discovered`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
