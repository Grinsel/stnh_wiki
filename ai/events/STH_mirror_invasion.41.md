# Broken Mirror

- **Type:** Event
- **ID:** `STH_mirror_invasion.41`
- **Listed in:** [Events > STH_mirror_invasion](https://www.stnewhorizons.org/ai/events/groups/sth-mirror-invasion.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_mirror_invasion&selectedEvent=STH_mirror_invasion.41](https://www.stnewhorizons.org/events.html?namespace=STH_mirror_invasion&selectedEvent=STH_mirror_invasion.41)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_mirror_invasion` (faction: mirror, category: misc, 44 events)
- **Title:** Broken Mirror (text key `STH_mirror_invasion.41.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `tholian_room`
- **Source file:** `STH_mirror_invasion_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

\[Root.GetRulerTitle\] \[Root.Leader.GetName\]... My name is \[From.GetName\] and we represent the Tholian Assembly from the Other Side, a cruel dimension that we have been imprisoned within.

To get straight to the point I am in command of a Tholian battle fleet.

We have shifted an entire lattice node into this universe, our staging post to reunite the lattice and exterminate all threats to it.

If you attempt to stop us your death will be swift.

**Condition** (this text is used if):

- **Not:** Country flag *"tholian_vanguard_leader_met"* is set

## Description variant 2 of 2

Well \[Root.GetRulerTitle\], the time has passed. The lattice calls for your extermination.

We have shifted an entire world into this universe, our first step to reuniting the lattice.

Any efforts to stop us will be met with death.

**Condition** (this text is used if):

- Country flag *"tholian_vanguard_leader_met"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - Target "mirror tholian" exists
- **Then do:**
  - **Target "mirror tholian":**
    - Set country flag *"mirror_universe_invasion_force"*
    - **Add Casus Belli:**
      - Type: Cb Total Conquest
      - Who: Root
      - `days = 10000`
    - **Declare War:**
      - **Target:** root
      - Name: Mirror Universe Invasion
      - Attacker War Goal: Wg Total Conquest
  - **Add Casus Belli:**
    - Type: Cb Universe Defence
    - Who: Event Target:Mirror Tholian
    - `days = 10000`
  - **Set War Goal:**
    - Type: Wg Universe Defence
    - **Target:** root
    - Enemy: Event Target:Mirror Tholian
- **Otherwise:**
  - **Target "tholian vanguard":**
    - Set country flag *"mirror_universe_invasion_force"*
    - **Add Casus Belli:**
      - Type: Cb Total Conquest
      - Who: Root
      - `days = 10000`
    - **Declare War:**
      - **Target:** root
      - Name: Mirror Universe Invasion
      - Attacker War Goal: Wg Total Conquest
  - **Add Casus Belli:**
    - Type: Cb Universe Defence
    - Who: Event Target:Tholian Vanguard
    - `days = 10000`
  - **Set War Goal:**
    - Type: Wg Universe Defence
    - **Target:** root
    - Enemy: Event Target:Tholian Vanguard

## Options (4)

1. Why have you come here?
2. Surely we can negotiate?
3. It's war then.
4. Let us discuss terms of surrender.

## Option 1 of 4: Why have you come here?

Button text key: `STH_mirror_invasion.41.a`

### Effects

- **Response text:** Why? To take your worlds and break your ships of course. Surrender now, and perhaps some of you may serve us as subjects of the Alliance. Fight and you will die gloriously.
- *Dialog only - no gameplay effects*

## Option 2 of 4: Surely we can negotiate?

Button text key: `STH_mirror_invasion.41.b`

### Effects

- **Response text:** I will gladly negotiate your surrender.
- *Dialog only - no gameplay effects*

## Option 3 of 4: It's war then.

Button text key: `STH_mirror_invasion.41.c`

### Effects

- **Response text:** I expected no less. I shall very much enjoy your execution. Rest assured it will be screened to those few of your citizens who will survive our onslaught.
- ***Behind the scenes:***
  - **For every country:**
    - **Where:**
      - Has communications with The root scope
      - Is a normal country
      - Has Normal Events: **yes**
      - **None of these:**
        - The overlord exists
        - Is the same as The root scope
        - Is the same as Target "tholian vanguard"
    - Trigger event [STH_mirror_invasion.42](https://www.stnewhorizons.org/ai/events/STH_mirror_invasion.42.md) after 7 days (random delay up to 3 days)

### Triggers events

- [Broken Mirror](https://www.stnewhorizons.org/ai/events/STH_mirror_invasion.42.md) (`STH_mirror_invasion.42`)

## Option 4 of 4: Let us discuss terms of surrender.

Button text key: `STH_mirror_invasion.41.d`

### Shows if

The option is only shown if:

- Country flag *"tholian_assembly"* is set

### Effects

- **Response text:** You surprise me \[Root.GetRulerTitle\]. Perhaps you might serve the Alliance yet. The terms are unconditional. Accept that and you may live.
- *Dialog only - no gameplay effects*
- ***Behind the scenes:***
  - **Target "mirror tholian":**
    - Transfer ownership to: Target "tholian assembly"

## Triggered By (1)

Events that fire this event:

- [Broken Mirror](https://www.stnewhorizons.org/ai/events/STH_mirror_invasion.40.md) (`STH_mirror_invasion.40`) - via option 1 "On screen."

## Triggers (1)

Events this event fires:

- [Broken Mirror](https://www.stnewhorizons.org/ai/events/STH_mirror_invasion.42.md) (`STH_mirror_invasion.42`) - from option 3

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 13.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md)
- depth 4: [Tal Shiar Report](https://www.stnewhorizons.org/ai/events/STH_tomed.2.md) (`STH_tomed.2`)
- depth 5: [Starfleet Security Report](https://www.stnewhorizons.org/ai/events/STH_tomed.3.md) (`STH_tomed.3`)
- depth 6: [Federation provocation](https://www.stnewhorizons.org/ai/events/STH_tomed.11.md) (`STH_tomed.11`)
- depth 7: [The Tomed Incident](https://www.stnewhorizons.org/ai/events/STH_tomed.12.md) (`STH_tomed.12`)
- depth 8: [`STH_utility_events.100`](https://www.stnewhorizons.org/ai/events/STH_utility_events.100.md)
- depth 9: [Unusual Radiation Surge](https://www.stnewhorizons.org/ai/events/STH_mirror_invasion.1000.md) (`STH_mirror_invasion.1000`)
- depth 10: [Unusual Radiation Surge](https://www.stnewhorizons.org/ai/events/STH_mirror_invasion.1.md) (`STH_mirror_invasion.1`)
- depth 11: [Unusual Radiation Surge](https://www.stnewhorizons.org/ai/events/STH_mirror_invasion.0.md) (`STH_mirror_invasion.0`)
- depth 12: [Broken Mirror](https://www.stnewhorizons.org/ai/events/STH_mirror_invasion.40.md) (`STH_mirror_invasion.40`)
- depth 13: [Broken Mirror](https://www.stnewhorizons.org/ai/events/STH_mirror_invasion.41.md) (`STH_mirror_invasion.41`) <- **this event**

## Flags set by this event

`mirror_universe_invasion_force`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
