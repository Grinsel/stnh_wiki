# Broken Mirror

- **Type:** Event
- **ID:** `STH_mirror_invasion.19`
- **Listed in:** [Events > STH_mirror_invasion](https://www.stnewhorizons.org/ai/events/groups/sth-mirror-invasion.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_mirror_invasion&selectedEvent=STH_mirror_invasion.19](https://www.stnewhorizons.org/events.html?namespace=STH_mirror_invasion&selectedEvent=STH_mirror_invasion.19)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_mirror_invasion` (faction: mirror, category: misc, 44 events)
- **Title:** Broken Mirror (text key `STH_mirror_invasion.19.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_MirrorUniverse3` ([image](https://www.stnewhorizons.org/pictures/mirrorCrisis3.webp))
- **Source file:** `STH_mirror_invasion_events.txt`

## Description (3 variants)

The event text has 3 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 3

The last Terran Empire ship in this universe has been destroyed, and with it the immediate threat to the \[Root.GetName\] has abated.

While there is no guarantee that the threat from the Other Side will not re-emerge again in the future, their defeat in this universe is widely believed to have weakened the Terran Empire's war capacity considerably.

## Description variant 2 of 3

The last Klingon-Cardassian Alliance ship in this universe has been destroyed, and with it the immediate threat to the \[Root.GetName\] has abated.

While there is no guarantee that the threat from the Other Side will not re-emerge again in the future, their defeat in this universe is widely believed to have weakened the Alliance's war capacity considerably.

## Description variant 3 of 3

The last Klingon-Cardassian Alliance ship in this universe has been destroyed, and with it the immediate threat to the \[Root.GetName\] has abated.

While there is no guarantee that the threat from the Other Side will not re-emerge again in the future, their defeat in this universe is widely believed to have weakened the Alliance's war capacity considerably.

## Trigger Conditions

The event can only fire if:

- **Not:** Country flag *"killedMUNotification"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- End event chain: *"mirror_invasion_fed_chain"*
- End event chain: *"mirror_invasion_kca_chain"*
- End event chain: *"mirror_invasion_tho_chain"*
- Set country flag *"killedMUNotification"* (7 days)

## Options (5)

1. Excellent.
2. A senseless waste of lives...
3. It was a glorious battle!
4. \[Root.Capital.GetName\] prevails!
5. Excellent.

## Option 1 of 5: Excellent.

Button text key: `STH_mirror_invasion.19.a`

## Option 2 of 5: A senseless waste of lives...

Button text key: `STH_mirror_invasion.19.b.fed`

### Effects

- **Exclusive Trigger:**
  - Is United Or UFP Earth: **yes**
- Add Relic: Terran Combadge

## Option 3 of 5: It was a glorious battle!

Button text key: `STH_mirror_invasion.19.b.klingon`

### Effects

- **Exclusive Trigger:**
  - Country flag *"klingon_empire"* is set
- Add Relic: Klingon-Cardassian Alliance Symbol

## Option 4 of 5: \[Root.Capital.GetName\] prevails!

Button text key: `STH_mirror_invasion.19.b.cardassian`

### Effects

- **Exclusive Trigger:**
  - Is Cardassia Story Empire: **yes**
- Add Relic: Klingon-Cardassian Alliance Symbol

## Option 5 of 5: Excellent.

Button text key: `STH_mirror_invasion.19.c`

### Effects

- **Exclusive Trigger:**
  - **None of these:**
    - Is Cardassia Story Empire: **yes**
    - Is United Or UFP Earth: **yes**
    - Country flag *"klingon_empire"* is set

## Triggered By (1)

Events that fire this event:

- [`STH_mirror_invasion.18`](https://www.stnewhorizons.org/ai/events/STH_mirror_invasion.18.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`STH_mirror_invasion.18`](https://www.stnewhorizons.org/ai/events/STH_mirror_invasion.18.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_mirror_invasion.18`](https://www.stnewhorizons.org/ai/events/STH_mirror_invasion.18.md)
- depth 1: [Broken Mirror](https://www.stnewhorizons.org/ai/events/STH_mirror_invasion.19.md) (`STH_mirror_invasion.19`) <- **this event**

## Situation log event chains

This event starts, advances, checks or ends these situation-log event chains (quest entries):

### `mirror_invasion_fed_chain`

- **Title:** none in the data
- **Picture:** `sth_GFX_evt_MirrorUniverse1`
- **Source file:** `STH_MirrorUniverse_event_chains.txt`
- **Other events referring to it (3):** [Unusual Radiation Surge](https://www.stnewhorizons.org/ai/events/STH_mirror_invasion.0.md) (`STH_mirror_invasion.0`), [Broken Mirror](https://www.stnewhorizons.org/ai/events/STH_mirror_invasion.20.md) (`STH_mirror_invasion.20`), [Unusual Radiation Surge](https://www.stnewhorizons.org/ai/events/STH_mirror_invasion.1000.md) (`STH_mirror_invasion.1000`)

### `mirror_invasion_kca_chain`

- **Title:** none in the data
- **Picture:** `sth_GFX_evt_MirrorUniverse1b`
- **Source file:** `STH_MirrorUniverse_event_chains.txt`
- **Other events referring to it (4):** [Unusual Radiation Surge](https://www.stnewhorizons.org/ai/events/STH_mirror_invasion.0.md) (`STH_mirror_invasion.0`), [Broken Mirror](https://www.stnewhorizons.org/ai/events/STH_mirror_invasion.30.md) (`STH_mirror_invasion.30`), [Unusual Radiation Surge](https://www.stnewhorizons.org/ai/events/STH_mirror_invasion.1001.md) (`STH_mirror_invasion.1001`), [Unusual Radiation Surge](https://www.stnewhorizons.org/ai/events/STH_mirror_invasion.1002.md) (`STH_mirror_invasion.1002`)

### `mirror_invasion_tho_chain`

- **Title:** none in the data
- **Picture:** `sth_GFX_evt_MirrorUniverse1`
- **Source file:** `STH_MirrorUniverse_event_chains.txt`
- **Other events referring to it (3):** [Unusual Radiation Surge](https://www.stnewhorizons.org/ai/events/STH_mirror_invasion.0.md) (`STH_mirror_invasion.0`), [Broken Mirror](https://www.stnewhorizons.org/ai/events/STH_mirror_invasion.40.md) (`STH_mirror_invasion.40`), [Unusual Radiation Surge](https://www.stnewhorizons.org/ai/events/STH_mirror_invasion.1003.md) (`STH_mirror_invasion.1003`)

## Flags set by this event

`killedMUNotification`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
