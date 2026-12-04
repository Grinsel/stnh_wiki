# SOS Call Recieved

- **Type:** Event
- **ID:** `STH_gamma.224`
- **Listed in:** [Events > STH_gamma](https://www.stnewhorizons.org/ai/events/groups/sth-gamma.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_gamma&selectedEvent=STH_gamma.224](https://www.stnewhorizons.org/events.html?namespace=STH_gamma&selectedEvent=STH_gamma.224)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_gamma` (faction: generic, category: misc, 73 events)
- **Title:** SOS Call Recieved (text key `STH_gamma.224.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_spaceBattle3` ([image](https://www.stnewhorizons.org/pictures/spaceBattle3.webp))
- **Source file:** `STH_expedition_gamma_events.txt`

## Description (4 variants)

The event text has 4 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 4

\[gamma_leader_name.GetName\] we are receiving a distress call from a Nyberrite Alliance freighter under attack from pirates, their shields are failing and weapons are offline. They will not be able to last much longer.

If we are to aid them, we must do it now.

## Description variant 2 of 4

\[gamma_leader_name.GetName\] we are receiving a distress call from a Rakharian Free States passenger liner, carrying dignitories from their home world. They are under heavy attack from Cheka mercenaries, their shields are failing and their limited weapons pose no risk to their attackers. They will not be able to last much longer.

If we are to aid them, we must do it now.

## Description variant 3 of 4

Sir, the distress calling coming from an Argrathian Commonwealth science vessel, it looks like they have strayed into the territory of an isolationist group called the Bekkir. The Bekkir are clearly determined to purge the intruders regardless of their pleas for mercy. Defending the science vessel would be interfering in another culture's affairs, but the ship will not survive much longer without our help.

## Description variant 4 of 4

\[gamma_leader_name.GetName\] we are being hailed by a Skrreean transport feeling from a T'Rogoran vessel, the transports engines are failing and they are in danger of being caught by the T'Rogorans. Our attempts to hail both vessels are being ignored and it looks like the fight is coming to our fleet whether we like it or not.

## Trigger Conditions

The event can only fire if:

- **None of the following:**
  - **The owner:**
    - Country flag *"gamma_missions_recalled"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remember this as target *"gamma_ship_name"*
- **The leader:**
  - Remember this as target *"gamma_leader_name"*
- **The fleet:**
  - Remember this as target *"gamma_fleet_name"*
- **Randomly choose one of:**
  - **25:**
    - **Set Timed Ship Flag:**
      - Flag: Gamma Sos Nyberite
      - `days = 10`
  - **25:**
    - **Set Timed Ship Flag:**
      - Flag: Gamma Sos Rakhari
      - `days = 10`
  - **25:**
    - **Set Timed Ship Flag:**
      - Flag: Gamma Sos Argathi
      - `days = 10`
  - **25:**
    - **Set Timed Ship Flag:**
      - Flag: Gamma Sos Skkreen
      - `days = 10`

## Options (2)

1. All hands to battlestations.
2. Prepare to retreat.

## Option 1 of 2: All hands to battlestations.

Button text key: `STH_gamma.224.a`

### Effects

- **The leader:**
  - +50 Add Experience
- **Randomly choose one of:**
  - **70:**
    - **Modifier:**
      - `factor = 2`
      - **The fleet:**
        - Num Ships: at least 4
    - **Modifier:**
      - `factor = 2`
      - **The leader:**
        - Is Hero: **yes**
    - Trigger event [STH_gamma.225](https://www.stnewhorizons.org/ai/events/STH_gamma.225.md) after 3 days
  - **30:**
    - Trigger event [STH_gamma.226](https://www.stnewhorizons.org/ai/events/STH_gamma.226.md) after 3 days

### Triggers events

- [Fleet Victorious](https://www.stnewhorizons.org/ai/events/STH_gamma.225.md) (`STH_gamma.225`)
- [Fleet Defeated](https://www.stnewhorizons.org/ai/events/STH_gamma.226.md) (`STH_gamma.226`)

## Option 2 of 2: Prepare to retreat.

Button text key: `STH_gamma.224.b`

### Effects

- **The leader:**
  - -50 Add Experience
- **If the following is true:**
  - **The fleet:**
    - Fleet flag *"gamma_mission_1"* is set
- **Then do:**
  - Move Gamma Expo Year 2: **yes**
- **If the following is true:**
  - **The fleet:**
    - Fleet flag *"gamma_mission_2"* is set
- **Then do:**
  - Move Gamma Expo Year 3: **yes**
- **If the following is true:**
  - **The fleet:**
    - Fleet flag *"gamma_mission_3"* is set
- **Then do:**
  - Trigger event [STH_gamma.400](https://www.stnewhorizons.org/ai/events/STH_gamma.400.md) after 360 days (random delay up to 30 days)

### Triggers events

- [Time to return home](https://www.stnewhorizons.org/ai/events/STH_gamma.400.md) (`STH_gamma.400`)

## Triggered By (1)

Events that fire this event:

- [`STH_gamma.221`](https://www.stnewhorizons.org/ai/events/STH_gamma.221.md) - via its own effects (not a specific option)

## Triggers (3)

Events this event fires:

- [Fleet Victorious](https://www.stnewhorizons.org/ai/events/STH_gamma.225.md) (`STH_gamma.225`) - from option 1
- [Fleet Defeated](https://www.stnewhorizons.org/ai/events/STH_gamma.226.md) (`STH_gamma.226`) - from option 1
- [Time to return home](https://www.stnewhorizons.org/ai/events/STH_gamma.400.md) (`STH_gamma.400`) - from option 2

## Event Chain

Part of a chain of 66 events linked by triggering. Chain start: [Expedition to the Gamma Quadrant](https://www.stnewhorizons.org/ai/events/STH_gamma.4.md) (`STH_gamma.4`); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Expedition to the Gamma Quadrant](https://www.stnewhorizons.org/ai/events/STH_gamma.4.md) (`STH_gamma.4`)
- depth 1: [`STH_gamma.102`](https://www.stnewhorizons.org/ai/events/STH_gamma.102.md)
- depth 2: [Gamma Quadrant... Intresting Planet on sensors](https://www.stnewhorizons.org/ai/events/STH_gamma.110.md) (`STH_gamma.110`)
- depth 3: [Time to return home](https://www.stnewhorizons.org/ai/events/STH_gamma.400.md) (`STH_gamma.400`)
- depth 4: [SOS Call Recieved](https://www.stnewhorizons.org/ai/events/STH_gamma.224.md) (`STH_gamma.224`) <- **this event**

## Flags set by this event

`gamma_sos_argathi`, `gamma_sos_nyberite`, `gamma_sos_rakhari`, `gamma_sos_skkreen`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
