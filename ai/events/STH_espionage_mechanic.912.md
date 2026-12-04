# Clean Exit

- **Type:** Event
- **ID:** `STH_espionage_mechanic.912`
- **Listed in:** [Events > STH_espionage_mechanic](https://www.stnewhorizons.org/ai/events/groups/sth-espionage-mechanic.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_espionage_mechanic&selectedEvent=STH_espionage_mechanic.912](https://www.stnewhorizons.org/events.html?namespace=STH_espionage_mechanic&selectedEvent=STH_espionage_mechanic.912)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_espionage_mechanic` (faction: generic, category: misc, 61 events)
- **Title:** Clean Exit (text key `STH_espionage_mechanic.912.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_talShiar` ([image](https://www.stnewhorizons.org/pictures/talShiar.webp))
- **Source file:** `STH_espionage_mechanic.txt`

## Description

Our latest operation against the \[event_target:sth_intel_operation_target.GetName\] has ended without compromising the wider network. \[event_target:sth_intel_operation_leader.GetName\] reports that the team recovered more than the formal mission brief required: dormant access routes, partial dossiers, and a handful of authenticated channels that can still be exploited.

## Trigger Conditions

The event can only fire if:

- Target "sth intel operation target" exists
- Target "sth intel operation spynetwork" exists
- Target "sth intel operation leader" exists
- **Target "sth intel operation leader":**
  - Is Intel Leader: **yes**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"sth_intel_operation_prize_cooldown"* (720 days)

## Options (3)

1. Exploit the dossiers.
2. Preserve the network.
3. Seed a controlled leak.

## Option 1 of 3: Exploit the dossiers.

Button text key: `STH_espionage_mechanic.912.a`

### Effects

- **Add Intel Report:**
  - Category: Technology
  - +2 Level
  - `days = 900`
  - Who: Event Target:Sth Intel Operation Target
- **Add Intel Report:**
  - Category: Government
  - +1 Level
  - `days = 900`
  - Who: Event Target:Sth Intel Operation Target
- Gain Society Research +200, Physics Research +150
- **Target "sth intel operation leader":**
  - +150 Add Experience

## Option 2 of 3: Preserve the network.

Button text key: `STH_espionage_mechanic.912.b`

### Effects

- **Add Intel Report:**
  - Category: Diplomacy
  - +2 Level
  - `days = 720`
  - Who: Event Target:Sth Intel Operation Target
- **Target "sth intel operation spynetwork":**
  - +12 Add Spy Network Level
- Gain Unity +100, Influence +25
- **Target "sth intel operation leader":**
  - +125 Add Experience

## Option 3 of 3: Seed a controlled leak.

Button text key: `STH_espionage_mechanic.912.c`

### Effects

- **Add Intel Report:**
  - Category: Military
  - +2 Level
  - `days = 720`
  - Who: Event Target:Sth Intel Operation Target
- **Add Intel Report:**
  - Category: Diplomacy
  - +1 Level
  - `days = 720`
  - Who: Event Target:Sth Intel Operation Target
- Gain Influence +50, Society Research +100
- **Target "sth intel operation leader":**
  - +100 Add Experience

## Triggered By (1)

Events that fire this event:

- [`STH_espionage_mechanic.910`](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.910.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [`STH_espionage_mechanic.910`](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.910.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_espionage_mechanic.910`](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.910.md)
- depth 1: [`STH_espionage_mechanic.911`](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.911.md)
- depth 1: [Clean Exit](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.912.md) (`STH_espionage_mechanic.912`) <- **this event**

## Flags set by this event

`sth_intel_operation_prize_cooldown`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
