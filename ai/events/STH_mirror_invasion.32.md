# Broken Mirror

- **Type:** Event
- **ID:** `STH_mirror_invasion.32`
- **Listed in:** [Events > STH_mirror_invasion](https://www.stnewhorizons.org/ai/events/groups/sth-mirror-invasion.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_mirror_invasion&selectedEvent=STH_mirror_invasion.32](https://www.stnewhorizons.org/events.html?namespace=STH_mirror_invasion&selectedEvent=STH_mirror_invasion.32)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_mirror_invasion` (faction: mirror, category: misc, 44 events)
- **Title:** Broken Mirror (text key `STH_mirror_invasion.32.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `terran_ship_room` ([image](https://www.stnewhorizons.org/pictures/terran_ship_room.webp))
- **Source file:** `STH_mirror_invasion_events.txt`

## Description

My name is \[From.GetName\] and I come from the universe on the Other Side. Call it what you will, parallel... mirror... the place is the same.

I represent the Klingon-Cardassian Alliance, and we are here to destroy the \[mirror_universe_target.GetName\]. I suspect this may interest you too.

Join us, and together we can carve up their worlds between us.

## Trigger Conditions

The event can only fire if:

- Is a normal country
- ruler exists
- **Can Declare War:**
  - **Target:** event_target:klingon_cardassian_alliance_vanguard
  - Attacker War Goal: Wg Humiliation
- **Not:** Country flag *"klingon_cardassian_alliance_war_invite"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"klingon_cardassian_alliance_war_invite"*

## Options (5)

1. The 'Other Side'?
2. Why have you come here?
3. An opportunity too good to pass!
4. This is not our fight...
5. We will side with the \[mirror_universe_target.GetName\]!

## Option 1 of 5: The 'Other Side'?

Button text key: `STH_mirror_invasion.32.a`

### Effects

- **Response text:** Yes, the universe that exists parallel to this one. Call it what you will, alternate, mirror... whatever. Just know that it exists.
- *Dialog only - no gameplay effects*

## Option 2 of 5: Why have you come here?

Button text key: `STH_mirror_invasion.32.b`

### Effects

- **Response text:** To destroy the \[mirror_universe_target.GetName\]. It's as simple as that. You may not be aware of this, but we have suffered constant incursions by these meddlers over the years. It's only a matter of time before they sought to destroy us, so we've decided to take matters into our own hands and defend ourselves.
- *Dialog only - no gameplay effects*

## Option 3 of 5: An opportunity too good to pass!

Button text key: `STH_mirror_invasion.32.c`

### Effects

- **Response text:** You truly are a visionary \[Root.GetRulerTitle\].
- Join War: Event Target:Klingon Cardassian Alliance Vanguard
- Remember this as target *"mirror_universe_war_joiner_hostile"*
- **Target "mirror universe target":**
  - Trigger event [STH_mirror_invasion.33](https://www.stnewhorizons.org/ai/events/STH_mirror_invasion.33.md)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 0`
- **More likely (x10)** if
  - Has communications with Target "mirror universe target"
  - **None of the following:**
    - **Opinion:**
      - Who: Event Target:Mirror Universe Target
      - Value: more than -100

### Triggers events

- [Broken Mirror](https://www.stnewhorizons.org/ai/events/STH_mirror_invasion.33.md) (`STH_mirror_invasion.33`)

## Option 4 of 5: This is not our fight...

Button text key: `STH_mirror_invasion.32.d`

### Effects

- **Response text:** I just hope that decision doesn't come back to bite you.
- Remember this as target *"mirror_universe_war_joiner_neutral"*
- **Target "mirror universe target":**
  - Trigger event [STH_mirror_invasion.35](https://www.stnewhorizons.org/ai/events/STH_mirror_invasion.35.md)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 10`

### Triggers events

- [Broken Mirror](https://www.stnewhorizons.org/ai/events/STH_mirror_invasion.35.md) (`STH_mirror_invasion.35`)

## Option 5 of 5: We will side with the \[mirror_universe_target.GetName\]!

Button text key: `STH_mirror_invasion.32.e`

### Effects

- **Response text:** In that case \[Root.GetRulerTitle\], you can die alongside them.
- Join War: Event Target:Mirror Universe Target
- Remember this as target *"mirror_universe_war_joiner_friendly"*
- **Target "mirror universe target":**
  - Trigger event [STH_mirror_invasion.34](https://www.stnewhorizons.org/ai/events/STH_mirror_invasion.34.md)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 1`
- **More likely (x10)** if
  - Has communications with Target "mirror universe target"
  - **None of the following:**
    - **Opinion:**
      - Who: Event Target:Mirror Universe Target
      - Value: more than 100

### Triggers events

- [Broken Mirror](https://www.stnewhorizons.org/ai/events/STH_mirror_invasion.34.md) (`STH_mirror_invasion.34`)

## Triggered By (1)

Events that fire this event:

- [Broken Mirror](https://www.stnewhorizons.org/ai/events/STH_mirror_invasion.31.md) (`STH_mirror_invasion.31`) - via option 3 "It's war then."

## Triggers (3)

Events this event fires:

- [Broken Mirror](https://www.stnewhorizons.org/ai/events/STH_mirror_invasion.33.md) (`STH_mirror_invasion.33`) - from option 3
- [Broken Mirror](https://www.stnewhorizons.org/ai/events/STH_mirror_invasion.34.md) (`STH_mirror_invasion.34`) - from option 5
- [Broken Mirror](https://www.stnewhorizons.org/ai/events/STH_mirror_invasion.35.md) (`STH_mirror_invasion.35`) - from option 4

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 14.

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
- depth 12: [Broken Mirror](https://www.stnewhorizons.org/ai/events/STH_mirror_invasion.30.md) (`STH_mirror_invasion.30`)
- depth 13: [Broken Mirror](https://www.stnewhorizons.org/ai/events/STH_mirror_invasion.31.md) (`STH_mirror_invasion.31`)
- depth 14: [Broken Mirror](https://www.stnewhorizons.org/ai/events/STH_mirror_invasion.32.md) (`STH_mirror_invasion.32`) <- **this event**

## Flags set by this event

`klingon_cardassian_alliance_war_invite`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
