# \[This.GetName\] ready to aid the Klingons

- **Type:** Event
- **ID:** `STH_klingon_story.3008`
- **Listed in:** [Events > STH_klingon_story](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_story&selectedEvent=STH_klingon_story.3008](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_story&selectedEvent=STH_klingon_story.3008)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_klingon_story` (faction: klingon, category: story, 88 events)
- **Title:** \[This.GetName\] ready to aid the Klingons (text key `STH_klingon_story.3008.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_enterpriseC` ([image](https://www.stnewhorizons.org/pictures/enterpriseC.webp))
- **Source file:** `STH_klingon_story_events.txt`

## Description

\[This.GetName\] stands ready to aid the Klingons at \[narendra_destination.GetName\], intel on the situation is limited, but we do know a large force of cloaked vessels are preparing a final attack on the helpless colony.

The odds of defeating the enemy ships is low and the likelihood of survival is not in our favour, but whatever time we can bring to allow the Klingons to evacuate and bring in reinforcements will save lives!

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Narendra Planet
  - Remember this as target *"narendra_destination"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"klingon_empire"* is set
  - **Set Closed Borders:**
    - Who: Event Target:United Federation Of Planets
    - Status: **no**
    - +360 Forced

## Options (3)

1. Maximum Warp.
2. Maximum Warp.
3. Set course Warp 6.

## Option 1 of 3: Maximum Warp.

Button text key: `STH_klingon_story.3008.a`

**Tooltip:** *This option will cost more, but will allow our ship to arrive at the destination quickly in order to save more lives, but at greater risk to the ship and crew.* (key `STH_klingon_story.3008.a.tooltip`)

### Shows if

The option is only shown if:

- **The owner:**
  - Is player-controlled

### Effects

- **The owner:**
  - Gain Unity -75
- **If the following is true:**
  - Target "rachaelgarrett" exists
- **Then do:**
  - **The fleet:**
    - Assign leader: Target "rachaelgarrett"
- **Enable special project:**
  - Name: Defend the Klingons
  - Location: Event Target:Narendra Destination
- **The fleet:**
  - Set Location: Event Target:Narendra Destination
  - **The leader:**
    - **Set Timed Leader Flag:**
      - Flag: Fed Narendra Leader
      - `days = 100`
- Remember this globally as target *"narendra_ship"*
- Apply modifier **"Rescue Ship"** for 360 days

### Flags set

`fed_narendra_leader`

## Option 2 of 3: Maximum Warp.

Button text key: `STH_klingon_story.3008.a`

### Shows if

The option is only shown if:

- **The owner:**
  - Is AI-controlled

### Effects

- **If the following is true:**
  - Target "rachaelgarrett" exists
- **Then do:**
  - **The fleet:**
    - Assign leader: Target "rachaelgarrett"
- **The fleet:**
  - Set Location: Event Target:Narendra Destination
- **The owner:**
  - Trigger event [STH_klingon_story.3009](https://www.stnewhorizons.org/ai/events/STH_klingon_story.3009.md) after 4 days
- Remember this globally as target *"narendra_ship"*
- Apply modifier **"Rescue Ship"** for 360 days

### Triggers events

- [Battle of \[narendra_destination.GetName\]](https://www.stnewhorizons.org/ai/events/STH_klingon_story.3009.md) (`STH_klingon_story.3009`)

## Option 3 of 3: Set course Warp 6.

Button text key: `STH_klingon_story.3008.b`

### Shows if

The option is only shown if:

- **The owner:**
  - Is player-controlled

### Effects

- **If the following is true:**
  - Target "rachaelgarrett" exists
- **Then do:**
  - **The fleet:**
    - Assign leader: Target "rachaelgarrett"
- **Enable special project:**
  - Name: Defend the Klingons
  - Location: Event Target:Narendra Destination
- Apply modifier **"Rescue Ship"** for 600 days

## Triggered By (1)

Events that fire this event:

- [Klingons Call for Help](https://www.stnewhorizons.org/ai/events/STH_klingon_story.3006.md) (`STH_klingon_story.3006`) - via option 1 "Send the Enterprise-C.", option 2 "Send \[narendra_ship_1.GetName\].", option 3 "Send \[narendra_ship_2.GetName\]."

## Triggers (1)

Events this event fires:

- [Battle of \[narendra_destination.GetName\]](https://www.stnewhorizons.org/ai/events/STH_klingon_story.3009.md) (`STH_klingon_story.3009`) - from option 2

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 10.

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
- depth 9: [Klingons Call for Help](https://www.stnewhorizons.org/ai/events/STH_klingon_story.3006.md) (`STH_klingon_story.3006`)
- depth 10: [\[This.GetName\] ready to aid the Klingons](https://www.stnewhorizons.org/ai/events/STH_klingon_story.3008.md) (`STH_klingon_story.3008`) <- **this event**

## Flags set by this event

`fed_narendra_leader`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
