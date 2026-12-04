# Nemesis

- **Type:** Event
- **ID:** `STH_nemesis.39`
- **Listed in:** [Events > STH_nemesis](https://www.stnewhorizons.org/ai/events/groups/sth-nemesis.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_nemesis&selectedEvent=STH_nemesis.39](https://www.stnewhorizons.org/events.html?namespace=STH_nemesis&selectedEvent=STH_nemesis.39)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_nemesis` (faction: generic, category: misc, 49 events)
- **Title:** Nemesis (text key `STH_nemesis.39.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_scimitar2` ([image](https://www.stnewhorizons.org/pictures/scimitar2.webp))
- **Source file:** `STH_nemesis_events.txt`

## Description (3 variants)

The event text has 3 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 3

As Picard and the away team returned to their ship orbiting Romulus concerned and confused by the what had transpired in front of Shinzon. Was this individual really a clone of the Jean-Luc Picard and what does it mean for the future of the Federation-Romulan relations? Just as the question was being discussed Picard disappeared in the buzz of a Reman transporter.

Aboard the Scimitar in the darkness the Captain found himself chained to an operating chair. Shinzon stepped forward and addresses Picard, 'I need your blood Jean-Luc, to repair the damage to my cells. I'm afraid you won't survive to witness the victory of the echo over the voice and once I have your future... We will no longer bow before anyone as slaves. Not the Romulans and not your mighty Federation.'

'We ...are a race bred for war. And conquest'.

## Description variant 2 of 3

As \[nemesis_leader.GetName\] and the away team returned to their ship orbiting Romulus a number of concerns were raised. Was this individual really a clone of a Starfleet captain and does that make him more or less trustworthy? Suddenly \[nemesis_leader.GetName\] vanished in the hum of a Reman transporter.

Aboard the Scimitar in the darkness \[nemesis_leader.GetName\] found themselves secured in the ships dark brig. Shinzon stepped forward and addressed the commanding officer, explaining that he is an imperfect clone and requires \[Root.GetName\] hand over one of their scientists in exchange for \[nemesis_leader.GetName\]'s life. The scientist will serve as a prisoner whose expertise will be used to keep the young human alive.

With a knowing grin Shinzon declares, we will no longer bow before anyone as slaves. Not the Romulans and not your mighty Federation.

'We ...are a race bred for war. And conquest'.

## Description variant 3 of 3

As \[nemesis_leader.GetName\] and the away team returned to their ship orbiting Romulus a number of concerns were raised. Was this individual really a clone of a human captain and could a fragile human really survive the harsh conditions on Remus? Suddenly \[nemesis_leader.GetName\] vanished in the hum of a Reman transporter.

Aboard the Scimitar in the darkness \[nemesis_leader.GetName\] found themselves secured within a dark brig. Shinzon stepped forward and addressed the commanding officer, explaining that he is an imperfect clone and requires \[Root.GetName\] hand over one of their scientists in exchange for \[nemesis_leader.GetName\]'s life. The scientist will serve as a prisoner whose expertise will be used to keep the young human alive.

With a knowing grin Shinzon declares, we will no longer bow before anyone as slaves. Not the Romulans, the Federation and certainly not the mighty \[Root.GetName\].

'We ...are a race bred for war. And conquest'.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"nemesis_captain_captured"*

## Options (1)

1. This is an outrage!

## Option 1 of 1: This is an outrage!

Button text key: `STH_nemesis.39.a`

### Effects

- Trigger event [STH_nemesis.40](https://www.stnewhorizons.org/ai/events/STH_nemesis.40.md)

### Triggers events

- [Nemesis](https://www.stnewhorizons.org/ai/events/STH_nemesis.40.md) (`STH_nemesis.40`)

## Triggered By (1)

Events that fire this event:

- [Nemesis](https://www.stnewhorizons.org/ai/events/STH_nemesis.38.md) (`STH_nemesis.38`) - via option 8 "We must think about all that has been said here."

## Triggers (1)

Events this event fires:

- [Nemesis](https://www.stnewhorizons.org/ai/events/STH_nemesis.40.md) (`STH_nemesis.40`) - from option 1

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [Waiting in the Raptors Nest](https://www.stnewhorizons.org/ai/events/STH_nemesis.36.md) (`STH_nemesis.36`); this event is at depth 3.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Waiting in the Raptors Nest](https://www.stnewhorizons.org/ai/events/STH_nemesis.36.md) (`STH_nemesis.36`)
- depth 1: [Out of the Shadows](https://www.stnewhorizons.org/ai/events/STH_nemesis.37.md) (`STH_nemesis.37`)
- depth 2: [Nemesis](https://www.stnewhorizons.org/ai/events/STH_nemesis.38.md) (`STH_nemesis.38`)
- depth 3: [Nemesis](https://www.stnewhorizons.org/ai/events/STH_nemesis.39.md) (`STH_nemesis.39`) <- **this event**
- depth 4: [Nemesis](https://www.stnewhorizons.org/ai/events/STH_nemesis.40.md) (`STH_nemesis.40`)
- depth 5: [Nemesis - Leader rescued!](https://www.stnewhorizons.org/ai/events/STH_nemesis.41.md) (`STH_nemesis.41`)
- depth 5: [Nemesis - Rescue Failed](https://www.stnewhorizons.org/ai/events/STH_nemesis.42.md) (`STH_nemesis.42`)

## Flags set by this event

`nemesis_captain_captured`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
