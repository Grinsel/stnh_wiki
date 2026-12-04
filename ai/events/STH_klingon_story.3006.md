# Klingons Call for Help

- **Type:** Event
- **ID:** `STH_klingon_story.3006`
- **Listed in:** [Events > STH_klingon_story](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_story&selectedEvent=STH_klingon_story.3006](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_story&selectedEvent=STH_klingon_story.3006)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_klingon_story` (faction: klingon, category: story, 88 events)
- **Title:** Klingons Call for Help (text key `STH_klingon_story.3006.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `klingon_room` ([image](https://www.stnewhorizons.org/pictures/klingon_room.webp))
- **Source file:** `STH_klingon_story_events.txt`

## Description

To anyone who can hear our message, I am \[klingon_sos_leader.GetName\] of the Klingon Empire, our planet is under attack from an unknown foe, they have breached our defenses and are preparing to deal the final blow against civilians.

We call on any ship in the vicinity to aid the Empire in its time of need.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"klingon_empire"* is set
  - **Pick a random owned leader:**
    - **Where:**
      - Has Total Skill: more than 1
    - **Weights:**
      - `base = 1`
      - **Modifier:**
        - `factor = 100`
        - Leader flag *"moghLeader"* is set
    - Remember this as target *"klingon_sos_leader"*
    - Set leader flag *"klingon_sos_leader"*
  - End Rivalry: Event Target:United Federation Of Planets
  - **Set Closed Borders:**
    - Who: Event Target:United Federation Of Planets
    - Status: **no**
    - +2000 Forced
- **Pick a random owned ship:**
  - **Where:**
    - Ship class is **Military Ship**
    - Ship flag *"hero_ship_enterpriseC"* is set OR Ship flag *"flag_ship_ambassador"* is set
  - Remember this as target *"narendra_enterprise"*
- **Pick a random owned ship:**
  - **Where:**
    - Ship class is **Military Ship**
    - **None of these:**
      - Ship flag *"hero_ship_enterpriseC"* is set
      - Ship flag *"flag_ship_ambassador"* is set
      - Ship size is **Deep Space Station**
      - Ship size is **Nor-Class Station**
  - **Weights:**
    - `base = 1`
    - **Modifier:**
      - `factor = 100`
      - Ship size is **Exploration Cruiser II**
  - Remember this as target *"narendra_ship_1"*
- **Pick a random owned ship:**
  - **Where:**
    - Ship class is **Military Ship**
    - **None of these:**
      - Ship flag *"hero_ship_enterpriseC"* is set
      - Ship flag *"flag_ship_ambassador"* is set
      - Is the same as Target "narendra ship 1"
      - Ship size is **Deep Space Station**
      - Ship size is **Nor-Class Station**
  - Remember this as target *"narendra_ship_2"*
- **If the following is true:**
  - **For any owned leader where:**
    - Leader flag *"rachaelgarrett"* is set
    - Is Stnh Commander: **yes**
- **Then do:**
  - **Pick a random owned leader:**
    - **Where:**
      - Leader flag *"rachaelgarrett"* is set
      - Is Stnh Commander: **yes**
    - Remember this globally as target *"rachaelgarrett"*
- **Otherwise:**
  - **Pick a random owned leader:**
    - **Where:**
      - Is Stnh Commander: **yes**
      - Has Total Skill: at least 3
    - **Weights:**
      - `base = 1`
      - **Modifier:**
        - `factor = 10`
        - Is Hero: **yes**
    - Remember this globally as target *"rachaelgarrett"*

## Options (4)

1. Send the Enterprise-C.
2. Send \[narendra_ship_1.GetName\].
3. Send \[narendra_ship_2.GetName\].
4. Refuse to help.

## Option 1 of 4: Send the Enterprise-C.

Button text key: `STH_klingon_story.3006.a`

### Shows if

The option is only shown if:

- Target "narendra enterprise" exists

### Effects

- Set country flag *"narendra_3_ufp_entC"*
- **Target "narendra enterprise":**
  - Set ship flag *"narendra_rescue_ship"*
  - Trigger event [STH_klingon_story.3008](https://www.stnewhorizons.org/ai/events/STH_klingon_story.3008.md)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 2`
- **More likely (x1000)** if Global flag *"STH_canon_mode_on"* is set

### Triggers events

- [\[This.GetName\] ready to aid the Klingons](https://www.stnewhorizons.org/ai/events/STH_klingon_story.3008.md) (`STH_klingon_story.3008`)

### Flags set

`narendra_3_ufp_entC`, `narendra_rescue_ship`

## Option 2 of 4: Send \[narendra_ship_1.GetName\].

Button text key: `STH_klingon_story.3006.b`

### Shows if

The option is only shown if:

- Target "narendra ship 1" exists

### Effects

- Set country flag *"narendra_3_ufp_random_ship"*
- **Target "narendra ship 1":**
  - Set ship flag *"narendra_rescue_ship"*
  - Trigger event [STH_klingon_story.3008](https://www.stnewhorizons.org/ai/events/STH_klingon_story.3008.md)

### Triggers events

- [\[This.GetName\] ready to aid the Klingons](https://www.stnewhorizons.org/ai/events/STH_klingon_story.3008.md) (`STH_klingon_story.3008`)

### Flags set

`narendra_3_ufp_random_ship`, `narendra_rescue_ship`

## Option 3 of 4: Send \[narendra_ship_2.GetName\].

Button text key: `STH_klingon_story.3006.c`

### Shows if

The option is only shown if:

- Target "narendra ship 2" exists

### Effects

- Set country flag *"narendra_3_ufp_random_ship"*
- **Target "narendra ship 2":**
  - Set ship flag *"narendra_rescue_ship"*
  - Trigger event [STH_klingon_story.3008](https://www.stnewhorizons.org/ai/events/STH_klingon_story.3008.md)

### Triggers events

- [\[This.GetName\] ready to aid the Klingons](https://www.stnewhorizons.org/ai/events/STH_klingon_story.3008.md) (`STH_klingon_story.3008`)

### Flags set

`narendra_3_ufp_random_ship`, `narendra_rescue_ship`

## Option 4 of 4: Refuse to help.

Button text key: `STH_klingon_story.3006.d`

### Effects

- Set country flag *"narendra_3_ufp_rejected"*
- Apply opinion modifier *"opinion_abandoned"* towards Target "klingon empire"
- **Target "klingon empire":**
  - Trigger event [STH_klingon_story.3007](https://www.stnewhorizons.org/ai/events/STH_klingon_story.3007.md) after 3 days

### Triggers events

- [No help coming](https://www.stnewhorizons.org/ai/events/STH_klingon_story.3007.md) (`STH_klingon_story.3007`)

### Flags set

`narendra_3_ufp_rejected`

## Triggered By (1)

Events that fire this event:

- [\[narendra_planet.GetName\] is under attack!](https://www.stnewhorizons.org/ai/events/STH_klingon_story.3005.md) (`STH_klingon_story.3005`) - via option 1 "Call for aid."

## Triggers (2)

Events this event fires:

- [No help coming](https://www.stnewhorizons.org/ai/events/STH_klingon_story.3007.md) (`STH_klingon_story.3007`) - from option 4
- [\[This.GetName\] ready to aid the Klingons](https://www.stnewhorizons.org/ai/events/STH_klingon_story.3008.md) (`STH_klingon_story.3008`) - from option 1, option 2, option 3

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 9.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md)
- depth 4: [`STH_klingon_story.3000`](https://www.stnewhorizons.org/ai/events/STH_klingon_story.3000.md)
- depth 5: [Celebration of a Local Hero](https://www.stnewhorizons.org/ai/events/STH_klingon_story.3001.md) (`STH_klingon_story.3001`)
- depth 6: [Disrespect from the Klingons](https://www.stnewhorizons.org/ai/events/STH_klingon_story.3002.md) (`STH_klingon_story.3002`)
- depth 7: [\[narendra_planet.GetName\] is under attack!](https://www.stnewhorizons.org/ai/events/STH_klingon_story.3004.md) (`STH_klingon_story.3004`)
- depth 8: [\[narendra_planet.GetName\] is under attack!](https://www.stnewhorizons.org/ai/events/STH_klingon_story.3005.md) (`STH_klingon_story.3005`)
- depth 9: [Klingons Call for Help](https://www.stnewhorizons.org/ai/events/STH_klingon_story.3006.md) (`STH_klingon_story.3006`) <- **this event**

## Flags set by this event

`klingon_sos_leader`, `narendra_3_ufp_entC`, `narendra_3_ufp_random_ship`, `narendra_3_ufp_rejected`, `narendra_rescue_ship`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
