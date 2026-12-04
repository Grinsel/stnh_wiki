# The Purge

- **Type:** Event
- **ID:** `STH_undine_story.70`
- **Listed in:** [Events > STH_undine_story](https://www.stnewhorizons.org/ai/events/groups/sth-undine-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_undine_story&selectedEvent=STH_undine_story.70](https://www.stnewhorizons.org/events.html?namespace=STH_undine_story&selectedEvent=STH_undine_story.70)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_undine_story` (faction: species_8472, category: story, 66 events)
- **Title:** The Purge (text key `STH_undine_story.70.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_undineThreat` ([image](https://www.stnewhorizons.org/pictures/undineThreat.webp))
- **Source file:** `STH_undine_story_events.txt`

## Description

The commune has decided, it is time to purge the universe of these lower lifeforms and extend the influence of the Fluidic species. We have learnt that there are four quadrants which need cleansing. In order to break their resitance we have targeted \[delta_target_1.GetName\] from the Delta Quadrant, \[gamma_target_1.GetName\] and \[gamma_target_2.GetName\] from the Gamma Quadrant, and \[alpha_beta_target_1.GetName\], \[alpha_beta_target_2.GetName\] and \[alpha_beta_target_3.GetName\] from the Alpha and Beta Quadrants.

For their insolence whatever option we take we will always declare war on the Borg. Now is our time to choose.

## Trigger Conditions

The event can only fire if:

- Country flag *"undine_vanguard"* is set
- Is player-controlled

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"the_borg_collective"* is set
  - Remember this globally as target *"borg_target_1"*
  - Set country flag *"borg_target_1"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"delta_empire"* is set
    - Is not a Fallen Empire
    - Controlled Systems: more than 2
  - Add Seen Bypass Type: Fluidic Rift
  - Remember this globally as target *"delta_target_1"*
  - Set country flag *"delta_target_1"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"alpha_beta_empire"* is set
    - Is not a Fallen Empire
    - Controlled Systems: at least 2
  - Add Seen Bypass Type: Fluidic Rift
  - Remember this globally as target *"alpha_beta_target_1"*
  - Set country flag *"alpha_beta_target_1"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"alpha_beta_empire"* is set
    - Is Major Fixed Start Country: **yes**
    - Is not a Fallen Empire
    - Controlled Systems: more than 3
    - **Not:** Is the same as Target "alpha beta target 1"
  - Add Seen Bypass Type: Fluidic Rift
  - Remember this globally as target *"alpha_beta_target_2"*
  - Set country flag *"alpha_beta_target_2"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"united_federation_of_planets"* is set OR Country flag *"united_earth"* is set
  - Add Seen Bypass Type: Fluidic Rift
  - Remember this globally as target *"alpha_beta_target_3"*
  - Set country flag *"alpha_beta_target_3"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"gamma_empire"* is set
    - Is Major Fixed Start Country: **yes**
    - Is not a Fallen Empire
    - Controlled Systems: at least 3
  - Add Seen Bypass Type: Fluidic Rift
  - Remember this globally as target *"gamma_target_1"*
  - Set country flag *"gamma_target_1"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"gamma_empire"* is set
    - Controlled Systems: at least 3
    - **Not:** Is the same as Target "gamma target 1"
  - Add Seen Bypass Type: Fluidic Rift
  - Remember this globally as target *"gamma_target_2"*
  - Set country flag *"gamma_target_2"*

## Options (4)

1. Delta Quadrant.
2. Alpha-Beta Quadrants.
3. Gamma Quadrant.
4. All out War.

## Option 1 of 4: Delta Quadrant.

Button text key: `STH_undine_story.70.a`

### Effects

- Set country flag *"undine_invasion_war_delta"*
- Activate Crisis Progression: Nemesis Path
- Set country flag *"undine_crisis"*
- Establish Communications No Message: Event Target:Borg Target 1
- Establish Communications No Message: Event Target:Delta Target 1
- **Add Casus Belli:**
  - Type: Cb Undine Purge
  - Who: Event Target:Borg Target 1
  - `days = 600`
- **Add Casus Belli:**
  - Type: Cb Undine Purge
  - Who: Event Target:Delta Target 1
  - `days = 600`
- Trigger event [STH_undine_story.71](https://www.stnewhorizons.org/ai/events/STH_undine_story.71.md) after 3 days

### Triggers events

- [Open Rifts to invade](https://www.stnewhorizons.org/ai/events/STH_undine_story.71.md) (`STH_undine_story.71`)

### Flags set

`undine_crisis`, `undine_invasion_war_delta`

## Option 2 of 4: Alpha-Beta Quadrants.

Button text key: `STH_undine_story.70.b`

### Effects

- Set country flag *"undine_invasion_war_alphabeta"*
- Activate Crisis Progression: Nemesis Path
- Establish Communications No Message: Event Target:Borg Target 1
- Establish Communications No Message: Event Target:Alpha Beta Target 1
- Establish Communications No Message: Event Target:Alpha Beta Target 2
- Establish Communications No Message: Event Target:Alpha Beta Target 3
- **Add Casus Belli:**
  - Type: Cb Undine Purge
  - Who: Event Target:Borg Target 1
  - `days = 600`
- **Add Casus Belli:**
  - Type: Cb Undine Purge
  - Who: Event Target:Alpha Beta Target 1
  - `days = 600`
- **Add Casus Belli:**
  - Type: Cb Undine Purge
  - Who: Event Target:Alpha Beta Target 2
  - `days = 600`
- **Add Casus Belli:**
  - Type: Cb Undine Purge
  - Who: Event Target:Alpha Beta Target 3
  - `days = 600`
- Trigger event [STH_undine_story.71](https://www.stnewhorizons.org/ai/events/STH_undine_story.71.md) after 3 days

### Triggers events

- [Open Rifts to invade](https://www.stnewhorizons.org/ai/events/STH_undine_story.71.md) (`STH_undine_story.71`)

### Flags set

`undine_invasion_war_alphabeta`

## Option 3 of 4: Gamma Quadrant.

Button text key: `STH_undine_story.70.c`

### Effects

- Set country flag *"undine_invasion_war_gamma"*
- Activate Crisis Progression: Nemesis Path
- Establish Communications No Message: Event Target:Borg Target 1
- Establish Communications No Message: Event Target:Gamma Target 1
- Establish Communications No Message: Event Target:Gamma Target 2
- **Add Casus Belli:**
  - Type: Cb Undine Purge
  - Who: Event Target:Borg Target 1
  - `days = 600`
- **Add Casus Belli:**
  - Type: Cb Undine Purge
  - Who: Event Target:Gamma Target 1
  - `days = 600`
- **Add Casus Belli:**
  - Type: Cb Undine Purge
  - Who: Event Target:Gamma Target 2
  - `days = 600`
- Trigger event [STH_undine_story.71](https://www.stnewhorizons.org/ai/events/STH_undine_story.71.md) after 3 days

### Triggers events

- [Open Rifts to invade](https://www.stnewhorizons.org/ai/events/STH_undine_story.71.md) (`STH_undine_story.71`)

### Flags set

`undine_invasion_war_gamma`

## Option 4 of 4: All out War.

Button text key: `STH_undine_story.70.d`

### Effects

- Set country flag *"undine_invasion_war_all"*
- Activate Crisis Progression: Nemesis Path
- Gain Menace +5000
- Trigger event [STH_undine_story.71](https://www.stnewhorizons.org/ai/events/STH_undine_story.71.md) after 3 days
- Gain Unity +1000, Influence +200, Energy Credits +1000, Minerals +1000
- Establish Communications No Message: Event Target:Borg Target 1
- Establish Communications No Message: Event Target:Alpha Beta Target 1
- Establish Communications No Message: Event Target:Alpha Beta Target 2
- Establish Communications No Message: Event Target:Alpha Beta Target 3
- Establish Communications No Message: Event Target:Gamma Target 1
- Establish Communications No Message: Event Target:Gamma Target 2
- Establish Communications No Message: Event Target:Delta Target 1
- **Add Casus Belli:**
  - Type: Cb Undine Purge
  - Who: Event Target:Borg Target 1
  - `days = 600`
- **Add Casus Belli:**
  - Type: Cb Undine Purge
  - Who: Event Target:Delta Target 1
  - `days = 600`
- **Add Casus Belli:**
  - Type: Cb Undine Purge
  - Who: Event Target:Gamma Target 1
  - `days = 600`
- **Add Casus Belli:**
  - Type: Cb Undine Purge
  - Who: Event Target:Gamma Target 2
  - `days = 600`
- **Add Casus Belli:**
  - Type: Cb Undine Purge
  - Who: Event Target:Alpha Beta Target 1
  - `days = 600`
- **Add Casus Belli:**
  - Type: Cb Undine Purge
  - Who: Event Target:Alpha Beta Target 2
  - `days = 600`
- **Add Casus Belli:**
  - Type: Cb Undine Purge
  - Who: Event Target:Alpha Beta Target 3
  - `days = 600`

### Triggers events

- [Open Rifts to invade](https://www.stnewhorizons.org/ai/events/STH_undine_story.71.md) (`STH_undine_story.71`)

### Flags set

`undine_invasion_war_all`

## Triggered By (1)

Events that fire this event:

- [The Weak Shall Perish](https://www.stnewhorizons.org/ai/events/STH_undine_story.59.md) (`STH_undine_story.59`) - via option 1 "War."

## Triggers (1)

Events this event fires:

- [Open Rifts to invade](https://www.stnewhorizons.org/ai/events/STH_undine_story.71.md) (`STH_undine_story.71`) - from option 1, option 2, option 3, option 4

## Event Chain

Part of a chain of 15 events linked by triggering. Chain start: [Encounter in \[From.From.From.GetName\]](https://www.stnewhorizons.org/ai/events/STH_onaction.11.md) (`STH_onaction.11`); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Encounter in \[From.From.From.GetName\]](https://www.stnewhorizons.org/ai/events/STH_onaction.11.md) (`STH_onaction.11`)
- depth 1: [Incoming Transmission](https://www.stnewhorizons.org/ai/events/STH_undine_crisis.101.md) (`STH_undine_crisis.101`)
- depth 2: [`STH_fix.29`](https://www.stnewhorizons.org/ai/events/STH_fix.29.md)
- depth 3: [The Weak Shall Perish](https://www.stnewhorizons.org/ai/events/STH_undine_story.59.md) (`STH_undine_story.59`)
- depth 4: [The Purge](https://www.stnewhorizons.org/ai/events/STH_undine_story.70.md) (`STH_undine_story.70`) <- **this event**

## Flags set by this event

`alpha_beta_target_1`, `alpha_beta_target_2`, `alpha_beta_target_3`, `borg_target_1`, `delta_target_1`, `gamma_target_1`, `gamma_target_2`, `undine_crisis`, `undine_invasion_war_all`, `undine_invasion_war_alphabeta`, `undine_invasion_war_delta`, `undine_invasion_war_gamma`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
