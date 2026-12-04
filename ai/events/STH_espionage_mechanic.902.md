# Compromised Transponder

- **Type:** Event
- **ID:** `STH_espionage_mechanic.902`
- **Listed in:** [Events > STH_espionage_mechanic](https://www.stnewhorizons.org/ai/events/groups/sth-espionage-mechanic.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_espionage_mechanic&selectedEvent=STH_espionage_mechanic.902](https://www.stnewhorizons.org/events.html?namespace=STH_espionage_mechanic&selectedEvent=STH_espionage_mechanic.902)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_espionage_mechanic` (faction: generic, category: misc, 61 events)
- **Title:** Compromised Transponder (text key `STH_espionage_mechanic.902.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_starshipExplosion` ([image](https://www.stnewhorizons.org/pictures/starshipExplosion.webp))
- **Source file:** `STH_espionage_mechanic.txt`

## Description

In the debris field left by our victory over the \[event_target:sth_intel_battle_recovery_target.GetName\], \[event_target:sth_intel_battle_recovery_leader.GetName\] reports that a crippled enemy vessel was still broadcasting authenticated command telemetry. The signal is fading, but there may be time to turn the wreck into something useful.

## Trigger Conditions

The event can only fire if:

- Target "sth intel battle recovery target" exists
- Target "sth intel battle recovery fleet" exists
- **Target "sth intel battle recovery fleet":**
  - The leader exists
  - **The leader:**
    - Is Intel Leader: **yes**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"sth_intel_covert_prize_cooldown"* (720 days)

## Options (3)

1. Decrypt the databanks.
2. Strip the wreckage under blackout protocols.
3. Attempt a covert seizure.

## Option 1 of 3: Decrypt the databanks.

Button text key: `STH_espionage_mechanic.902.a`

### Effects

- **Add Intel Report:**
  - Category: Technology
  - +2 Level
  - `days = 720`
  - Who: Event Target:Sth Intel Battle Recovery Target
- **Add Intel Report:**
  - Category: Military
  - +1 Level
  - `days = 720`
  - Who: Event Target:Sth Intel Battle Recovery Target
- Gain Physics Research +150, Engineering Research +150
- **Target "sth intel battle recovery fleet":**
  - **The leader:**
    - +150 Add Experience

## Option 2 of 3: Strip the wreckage under blackout protocols.

Button text key: `STH_espionage_mechanic.902.b`

### Effects

- **Add Intel Report:**
  - Category: Military
  - +1 Level
  - `days = 720`
  - Who: Event Target:Sth Intel Battle Recovery Target
- Gain Alloys +250, Engineering Research +100
- **Target "sth intel battle recovery fleet":**
  - **The leader:**
    - +100 Add Experience

## Option 3 of 3: Attempt a covert seizure.

Button text key: `STH_espionage_mechanic.902.c`

### Effects

- **Randomly choose one of:**
  - **70:**
    - **Add Intel Report:**
      - Category: Military
      - +3 Level
      - `days = 900`
      - Who: Event Target:Sth Intel Battle Recovery Target
    - **Add Intel Report:**
      - Category: Technology
      - +2 Level
      - `days = 900`
      - Who: Event Target:Sth Intel Battle Recovery Target
    - Gain Alloys +200, Engineering Research +200, Influence +25
    - **Target "sth intel battle recovery fleet":**
      - **The leader:**
        - +200 Add Experience
  - **30:**
    - **Add Intel Report:**
      - Category: Military
      - +1 Level
      - `days = 360`
      - Who: Event Target:Sth Intel Battle Recovery Target
    - Gain Engineering Research +50
    - **Target "sth intel battle recovery fleet":**
      - **The leader:**
        - +50 Add Experience

## Triggered By (1)

Events that fire this event:

- [`STH_espionage_mechanic.900`](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.900.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [`STH_espionage_mechanic.900`](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.900.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_espionage_mechanic.900`](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.900.md)
- depth 1: [`STH_espionage_mechanic.901`](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.901.md)
- depth 1: [Compromised Transponder](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.902.md) (`STH_espionage_mechanic.902`) <- **this event**

## Flags set by this event

`sth_intel_covert_prize_cooldown`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
