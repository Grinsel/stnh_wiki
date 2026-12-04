# Disrespect from the Klingons

- **Type:** Event
- **ID:** `STH_klingon_story.3002`
- **Listed in:** [Events > STH_klingon_story](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_story&selectedEvent=STH_klingon_story.3002](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_story&selectedEvent=STH_klingon_story.3002)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_klingon_story` (faction: klingon, category: story, 88 events)
- **Title:** Disrespect from the Klingons (text key `STH_klingon_story.3002.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `klingon_room` ([image](https://www.stnewhorizons.org/pictures/klingon_room.webp))
- **Source file:** `STH_klingon_story_events.txt`

## Description

My Praetor, I am \[romulan_narendra_leader.GetName\] and I bring you a report from our Tal Shiar operatives within Klingon Space.

Those brutish fools are currently engaging in a celebration of some foolish warrior's supposed victory against the might of the Imperial Navy. These continued insults against us are now erroding the public support for both the Imperial Navy and the Tal Shiar. We have taken it upon ourselves to prepare an attack against this colony that thanks to our intel gathered will not lead back to us.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned leader:**
  - **Where:**
    - Is Stnh Commander: **yes**
  - **Weights:**
    - `base = 1`
    - **Modifier:**
      - `factor = 100`
      - Has trait **Tal Shiar Operative**
    - **Modifier:**
      - `factor = 1000`
      - Has trait **Zhat Vash Operative**
  - Remember this as target *"romulan_narendra_leader"*
  - Set leader flag *"romulan_narendra_leader"*

## Options (3)

1. Destroy the Colony.
2. Destroy the Colony.
3. It is not worth the effort.

## Option 1 of 3: Destroy the Colony.

Button text key: `STH_klingon_story.3002.a`

### Shows if

The option is only shown if:

- Is AI-controlled

### Effects

- Set country flag *"narendra_3_rom_accepted"*
- ***Behind the scenes:***
  - **Pick a random country:**
    - **Where:**
      - Country flag *"klingon_empire"* is set
    - **Set Closed Borders:**
      - Who: Event Target:Romulan Star Empire
      - Status: **no**
      - +600 Forced
    - Trigger event [STH_klingon_story.3004](https://www.stnewhorizons.org/ai/events/STH_klingon_story.3004.md) after 44 days
  - Trigger event [STH_klingon_story.3003](https://www.stnewhorizons.org/ai/events/STH_klingon_story.3003.md) after 45 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 2`
- **More likely (x1000)** if Global flag *"STH_canon_mode_on"* is set

### Triggers events

- [Attack Successfully completed](https://www.stnewhorizons.org/ai/events/STH_klingon_story.3003.md) (`STH_klingon_story.3003`)
- [\[narendra_planet.GetName\] is under attack!](https://www.stnewhorizons.org/ai/events/STH_klingon_story.3004.md) (`STH_klingon_story.3004`)

### Flags set

`narendra_3_rom_accepted`

## Option 2 of 3: Destroy the Colony.

Button text key: `STH_klingon_story.3002.a`

### Shows if

The option is only shown if:

- Is player-controlled

### Effects

- **Response text:** A wise choice, the Tal Shiar will not disappoint.
- **Enable special project:**
  - Name: Attack the Colony
  - Location: Event Target:Narendra Planet
- Set country flag *"narendra_3_rom_accepted"*
- ***Behind the scenes:***
  - **Pick a random country:**
    - **Where:**
      - Country flag *"klingon_empire"* is set
    - **Set Closed Borders:**
      - Who: Event Target:Romulan Star Empire
      - Status: **no**
      - +600 Forced

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 2`
- **More likely (x1000)** if Global flag *"STH_canon_mode_on"* is set

### Flags set

`narendra_3_rom_accepted`

## Option 3 of 3: It is not worth the effort.

Button text key: `STH_klingon_story.3002.b`

### Effects

- Set country flag *"narendra_3_rom_rejected"*

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 2`
- **Blocked** if Global flag *"STH_canon_mode_on"* is set

### Flags set

`narendra_3_rom_rejected`

## Triggered By (1)

Events that fire this event:

- [Celebration of a Local Hero](https://www.stnewhorizons.org/ai/events/STH_klingon_story.3001.md) (`STH_klingon_story.3001`) - via option 1 "Let the celebrations begin."

## Triggers (2)

Events this event fires:

- [Attack Successfully completed](https://www.stnewhorizons.org/ai/events/STH_klingon_story.3003.md) (`STH_klingon_story.3003`) - from option 1
- [\[narendra_planet.GetName\] is under attack!](https://www.stnewhorizons.org/ai/events/STH_klingon_story.3004.md) (`STH_klingon_story.3004`) - from option 1

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 6.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md)
- depth 4: [`STH_klingon_story.3000`](https://www.stnewhorizons.org/ai/events/STH_klingon_story.3000.md)
- depth 5: [Celebration of a Local Hero](https://www.stnewhorizons.org/ai/events/STH_klingon_story.3001.md) (`STH_klingon_story.3001`)
- depth 6: [Disrespect from the Klingons](https://www.stnewhorizons.org/ai/events/STH_klingon_story.3002.md) (`STH_klingon_story.3002`) <- **this event**

## Flags set by this event

`narendra_3_rom_accepted`, `narendra_3_rom_rejected`, `romulan_narendra_leader`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
